import { amountBounds, findCurrency } from './currencies';

export type ErrorCode =
	| 'invalid_email'
	| 'invalid_amount'
	| 'invalid_currency'
	| 'invalid_gpg'
	| 'invalid_name'
	| 'invalid_message'
	| 'invalid_json';

export type Validated<T> = { ok: true; value: T } | { ok: false; error: ErrorCode };

export type RegisterInput = {
	email: string;
	amount?: number;
	currency?: string;
	gpg?: string;
	name?: string;
	message?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
const FINGERPRINT = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;
const ARMOR_BEGIN = '-----BEGIN PGP PUBLIC KEY BLOCK-----';
const ARMOR_END = '-----END PGP PUBLIC KEY BLOCK-----';

export const MAX_EMAIL = 254;
export const MAX_GPG = 16_384;
export const MAX_NAME = 100;
export const MAX_MESSAGE = 1000;

export function normalizeText(input: unknown, max: number): string | undefined {
	if (typeof input !== 'string') return undefined;
	const text = input.trim();
	return text.length === 0 || text.length > max ? undefined : text;
}

export function normalizeEmail(input: unknown): string | undefined {
	if (typeof input !== 'string') return undefined;
	const email = input.trim().toLowerCase();
	if (email.length === 0 || email.length > MAX_EMAIL || !EMAIL.test(email)) return undefined;
	return email;
}

export function normalizeAmount(input: unknown, currency: string): number | undefined {
	if (typeof input !== 'number' || !Number.isFinite(input)) return undefined;
	const { min, max } = amountBounds(currency);
	if (input < min || input > max) return undefined;
	const places = Math.round(-Math.log10(min));
	return Number(input.toFixed(places)) === input ? input : undefined;
}

export function normalizeGpg(input: unknown): string | undefined {
	const key = normalizeText(input, MAX_GPG);
	if (key === undefined) return undefined;
	if (key.startsWith(ARMOR_BEGIN) && key.endsWith(ARMOR_END)) return key;
	const fingerprint = key.replaceAll(' ', '').toUpperCase();
	return FINGERPRINT.test(fingerprint) ? fingerprint : undefined;
}

function isRecord(input: unknown): input is Record<string, unknown> {
	return typeof input === 'object' && input !== null && !Array.isArray(input);
}

export function validateRegister(body: unknown): Validated<RegisterInput> {
	if (!isRecord(body)) return { error: 'invalid_json', ok: false };
	const email = normalizeEmail(body.email);
	if (email === undefined) return { error: 'invalid_email', ok: false };
	const value: RegisterInput = { email };
	if (body.amount !== undefined) {
		const currency = findCurrency(body.currency);
		if (currency === undefined) return { error: 'invalid_currency', ok: false };
		const amount = normalizeAmount(body.amount, currency.code);
		if (amount === undefined) return { error: 'invalid_amount', ok: false };
		value.amount = amount;
		value.currency = currency.code;
	}
	if (body.gpg !== undefined) {
		const gpg = normalizeGpg(body.gpg);
		if (gpg === undefined) return { error: 'invalid_gpg', ok: false };
		value.gpg = gpg;
	}
	if (body.name !== undefined) {
		const name = normalizeText(body.name, MAX_NAME);
		if (name === undefined) return { error: 'invalid_name', ok: false };
		value.name = name;
	}
	if (body.message !== undefined) {
		const message = normalizeText(body.message, MAX_MESSAGE);
		if (message === undefined) return { error: 'invalid_message', ok: false };
		value.message = message;
	}
	return { ok: true, value };
}

export function validateUnregister(body: unknown): Validated<{ email: string }> {
	if (!isRecord(body)) return { error: 'invalid_json', ok: false };
	const email = normalizeEmail(body.email);
	if (email === undefined) return { error: 'invalid_email', ok: false };
	return { ok: true, value: { email } };
}
