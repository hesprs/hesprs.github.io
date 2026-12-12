import type { RegisterInput } from '@repo/shared/validate';

const BASE_URL = import.meta.env.DEV
	? 'http://127.0.0.1:8787'
	: 'https://hesperi-support.hesprs.workers.dev';

export async function fetchCount(): Promise<number> {
	const response = await fetch(`${BASE_URL}/count`);
	if (!response.ok) throw new Error('network');
	const data = (await response.json()) as { count: number };
	return data.count;
}

async function post(path: string, body: unknown): Promise<void> {
	const response = await fetch(`${BASE_URL}${path}`, {
		body: JSON.stringify(body),
		headers: { 'content-type': 'application/json' },
		method: 'POST',
	});
	if (response.ok) return;
	const data = (await response.json().catch(() => {})) as { error?: string } | undefined;
	throw new Error(data?.error ?? 'network');
}

export function registerSupport(payload: RegisterInput): Promise<void> {
	return post('/register', payload);
}

export function unregister(email: string): Promise<void> {
	return post('/unregister', { email });
}
