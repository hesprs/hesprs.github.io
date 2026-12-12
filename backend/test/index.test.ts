import { createTestServer } from '@cloudflare/test-server';
import {
	afterAll,
	afterEach,
	beforeAll,
	beforeEach,
	expect,
	setDefaultTimeout,
	test,
} from 'bun:test';

// Integration tests against the built Worker in the real Workers runtime.
// The test server runs .cloudflare/output with local D1 and rate limit bindings,
// so it never touches the dev state in .cloudflare/state. Run bun compile first.
// Everything is asserted through HTTP responses only.

const server = createTestServer({ workers: [{ projectDir: `${import.meta.dir}/..` }] });
const worker = server.getWorker<typeof import('../cloudflare.config')>();
const ORIGIN = 'https://hesprs.github.io';

type ServerResponse = Awaited<ReturnType<typeof server.fetch>>;

setDefaultTimeout(20_000);

let ipSeq = 0;
const nextIp = () => `10.77.${++ipSeq}.1`;

type Call = {
	body?: unknown;
	contentType?: string;
	ip?: string;
	method?: string;
	origin?: string;
	raw?: string;
};

function call(path: string, opts: Call = {}): Promise<ServerResponse> {
	const headers: Record<string, string> = {
		'cf-connecting-ip': opts.ip ?? nextIp(),
		origin: opts.origin ?? ORIGIN,
	};
	const body = opts.raw ?? (opts.body === undefined ? undefined : JSON.stringify(opts.body));
	if (body !== undefined) headers['content-type'] = opts.contentType ?? 'application/json';
	return server.fetch(path, {
		body,
		headers,
		method: opts.method ?? (body === undefined ? 'GET' : 'POST'),
	});
}

async function json(response: ServerResponse): Promise<unknown> {
	return response.json();
}

async function count(ip?: string): Promise<number> {
	const response = await call('/count', { ip });
	expect(response.status).toBe(200);
	const data = (await response.json()) as { count: number };
	return data.count;
}

async function register(body: unknown, ip?: string): Promise<ServerResponse> {
	return call('/register', { body, ip });
}

async function unregister(email: string, ip?: string): Promise<ServerResponse> {
	return call('/unregister', { body: { email }, ip });
}

beforeAll(async () => {
	await server.listen();
});

beforeEach(async () => {
	await worker.applyD1Migrations('DB');
});

afterEach(async () => {
	await server.reset();
});

afterAll(async () => {
	await server.close();
});

test('count starts at zero and allows the site origin', async () => {
	const response = await call('/count');
	expect(response.status).toBe(200);
	expect(await json(response)).toEqual({ count: 0 });
	expect(response.headers.get('access-control-allow-origin')).toBe(ORIGIN);
});

test('register accepts a bare email and count reflects it', async () => {
	const response = await register({ email: ' Alice@Example.COM ' });
	expect(response.status).toBe(200);
	expect(await json(response)).toEqual({ ok: true });
	expect(await count()).toBe(1);
});

test('register accepts the optional name and message', async () => {
	const response = await register({
		email: 'a@b.co',
		message: 'keep up the good work',
		name: 'Ada',
	});
	expect(response.status).toBe(200);
	expect(await json(response)).toEqual({ ok: true });
	expect(await count()).toBe(1);
});

test('registering the same email twice keeps one registration', async () => {
	await register({ amount: 5, currency: 'USD', email: 'a@b.co' });
	await register({ amount: 9, currency: 'EUR', email: 'a@b.co' });
	expect(await count()).toBe(1);
});

test('unregister removes the registration', async () => {
	await register({ email: 'a@b.co' });
	const response = await unregister('a@b.co');
	expect(response.status).toBe(200);
	expect(await json(response)).toEqual({ ok: true });
	expect(await count()).toBe(0);
});

test('unregister of an unknown email still succeeds', async () => {
	const response = await unregister('nobody@b.co');
	expect(response.status).toBe(200);
	expect(await json(response)).toEqual({ ok: true });
	expect(await count()).toBe(0);
});

// The rules themselves are tested in @repo/shared; this only pins the HTTP contract.
test('a validation failure is reported as 400 with the error code', async () => {
	const response = await register({ email: 'not-an-email' });
	expect(response.status).toBe(400);
	expect(await json(response)).toEqual({ error: 'invalid_email' });
});

test('an invalid name or message is reported with its own error code', async () => {
	const badName = await register({ email: 'a@b.co', name: '   ' });
	expect(badName.status).toBe(400);
	expect(await json(badName)).toEqual({ error: 'invalid_name' });
	const badMessage = await register({ email: 'a@b.co', message: 'x'.repeat(1001) });
	expect(badMessage.status).toBe(400);
	expect(await json(badMessage)).toEqual({ error: 'invalid_message' });
});

test('register rejects malformed JSON', async () => {
	const response = await call('/register', { raw: '{' });
	expect(response.status).toBe(400);
	expect(await json(response)).toEqual({ error: 'invalid_json' });
});

test('register rejects an oversized body', async () => {
	const response = await register({ email: 'a@b.co', gpg: 'x'.repeat(33_000) });
	expect(response.status).toBe(413);
	expect(await json(response)).toEqual({ error: 'payload_too_large' });
});

test('a cross-site text/plain form post is rejected', async () => {
	const response = await call('/unregister', {
		contentType: 'text/plain',
		origin: 'https://evil.example',
		raw: '{"email":"a@b.co","pad":"="}',
	});
	expect(response.status).toBe(415);
	expect(await json(response)).toEqual({ error: 'unsupported_media_type' });
});

test('a JSON content type with parameters is accepted', async () => {
	const response = await call('/register', {
		body: { email: 'a@b.co' },
		contentType: 'application/json; charset=utf-8',
	});
	expect(response.status).toBe(200);
});

test('responses are not cacheable', async () => {
	const response = await call('/count');
	expect(response.headers.get('cache-control')).toBe('no-store');
});

test('fourth write from one client within a minute is rate limited', async () => {
	const ip = nextIp();
	await Promise.all(
		[1, 2, 3].map(async (n) => {
			const response = await register({ email: `limit${n}@example.com` }, ip);
			expect(response.status).toBe(200);
		}),
	);
	const response = await register({ email: 'limit4@example.com' }, ip);
	expect(response.status).toBe(429);
	expect(await json(response)).toEqual({ error: 'rate_limited' });
});

test('thirty-first read from one client within a minute is rate limited', async () => {
	const ip = nextIp();
	await Promise.all(
		Array.from({ length: 30 }, async () => {
			const response = await call('/count', { ip });
			expect(response.status).toBe(200);
		}),
	);
	const response = await call('/count', { ip });
	expect(response.status).toBe(429);
});

test('unknown paths return 404', async () => {
	const response = await call('/nope');
	expect(response.status).toBe(404);
});

test('wrong methods return 405', async () => {
	const response = await call('/register');
	expect(response.status).toBe(405);
});

test('preflight returns 204 with CORS headers', async () => {
	const response = await call('/register', { method: 'OPTIONS' });
	expect(response.status).toBe(204);
	expect(response.headers.get('access-control-allow-origin')).toBe(ORIGIN);
});

test('foreign origins get no CORS header', async () => {
	const response = await call('/count', { origin: 'https://evil.example' });
	expect(response.headers.get('access-control-allow-origin')).toBeNull();
});
