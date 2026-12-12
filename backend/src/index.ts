import { validateRegister, validateUnregister } from '@repo/shared/validate';

export type Env = { DB: D1Database; WRITE_LIMITER: RateLimit; READ_LIMITER: RateLimit };

const ALLOWED_ORIGINS = new Set([
	'https://hesprs.github.io',
	'http://localhost:5173',
	'http://127.0.0.1:5173',
]);
const MAX_BODY = 32_768;

/** Carries a status and an error code to the one response boundary in fetch. */
class HttpError extends Error {
	constructor(
		readonly status: number,
		readonly code: string,
	) {
		super(code);
		this.name = 'HttpError';
	}
}

function corsHeaders(origin: string | null): Record<string, string> {
	if (origin === null || !ALLOWED_ORIGINS.has(origin)) return {};
	return {
		'access-control-allow-headers': 'content-type',
		'access-control-allow-methods': 'GET, POST, OPTIONS',
		'access-control-allow-origin': origin,
		vary: 'Origin',
	};
}

function json(data: unknown, status: number, origin: string | null): Response {
	return Response.json(data, {
		headers: { ...corsHeaders(origin), 'cache-control': 'no-store' },
		status,
	});
}

async function limit(limiter: RateLimit, request: Request): Promise<void> {
	const { success } = await limiter.limit({
		key: request.headers.get('cf-connecting-ip') ?? 'unknown',
	});
	if (!success) throw new HttpError(429, 'rate_limited');
}

async function readBody(request: Request): Promise<unknown> {
	// A text/plain POST is a CORS simple request, so it arrives without a preflight.
	// Requiring JSON keeps cross-site forms from reaching the write handlers.
	const media = request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase();
	if (media !== 'application/json') throw new HttpError(415, 'unsupported_media_type');

	if (Number(request.headers.get('content-length')) > MAX_BODY)
		throw new HttpError(413, 'payload_too_large');

	const text = await request.text();
	if (text.length > MAX_BODY) throw new HttpError(413, 'payload_too_large');

	try {
		return JSON.parse(text) as unknown;
	} catch {
		throw new HttpError(400, 'invalid_json');
	}
}

async function count(request: Request, env: Env): Promise<unknown> {
	await limit(env.READ_LIMITER, request);
	const row = await env.DB.prepare('SELECT COUNT(*) AS count FROM support').first<{
		count: number;
	}>();
	return { count: row?.count ?? 0 };
}

async function register(request: Request, env: Env): Promise<unknown> {
	await limit(env.WRITE_LIMITER, request);
	const result = validateRegister(await readBody(request));
	if (!result.ok) throw new HttpError(400, result.error);
	const { email, amount, currency, gpg, name, message } = result.value;
	await env.DB.prepare(
		`INSERT INTO support (email, amount, currency, gpg, name, message) VALUES (?, ?, ?, ?, ?, ?)
		 ON CONFLICT(email) DO UPDATE SET amount = excluded.amount, currency = excluded.currency, gpg = excluded.gpg, name = excluded.name, message = excluded.message, updated_at = datetime('now')`,
	)
		.bind(email, amount ?? 0, currency ?? '', gpg ?? '', name ?? '', message ?? '')
		.run();
	return { ok: true };
}

async function unregister(request: Request, env: Env): Promise<unknown> {
	await limit(env.WRITE_LIMITER, request);
	const result = validateUnregister(await readBody(request));
	if (!result.ok) throw new HttpError(400, result.error);
	await env.DB.prepare('DELETE FROM support WHERE email = ?').bind(result.value.email).run();
	return { ok: true };
}

type Handler = (request: Request, env: Env) => Promise<unknown>;

const ROUTES = new Map<string, { handler: Handler; method: string }>([
	['/count', { handler: count, method: 'GET' }],
	['/register', { handler: register, method: 'POST' }],
	['/unregister', { handler: unregister, method: 'POST' }],
]);

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const origin = request.headers.get('origin');
		if (request.method === 'OPTIONS')
			return new Response(undefined, { headers: corsHeaders(origin), status: 204 });

		const route = ROUTES.get(new URL(request.url).pathname);
		try {
			if (route === undefined) throw new HttpError(404, 'not_found');
			if (request.method !== route.method) throw new HttpError(405, 'method_not_allowed');
			return json(await route.handler(request, env), 200, origin);
		} catch (error) {
			if (error instanceof HttpError)
				return json({ error: error.code }, error.status, origin);
			throw error;
		}
	},
} satisfies ExportedHandler<Env>;
