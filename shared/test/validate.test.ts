import {
	AMOUNT_MAX,
	AMOUNT_MIN,
	amountBounds,
	currencyLabel,
	findCurrency,
} from '../src/currencies';
import {
	MAX_MESSAGE,
	MAX_NAME,
	normalizeAmount,
	normalizeEmail,
	normalizeGpg,
	normalizeText,
	validateRegister,
	validateUnregister,
} from '../src/validate';
import { expect, test } from 'bun:test';

test('generic bounds apply to an ordinary currency', () => {
	expect(amountBounds('USD')).toEqual({ max: AMOUNT_MAX, min: AMOUNT_MIN });
});

test('BTC lowers the ceiling and the floor to satoshi precision', () => {
	expect(amountBounds('BTC')).toEqual({ max: 1e3, min: 1e-8 });
});

test('weak currencies raise the ceiling', () => {
	expect(amountBounds('IDR').max).toBe(1e13);
	expect(amountBounds('VND').max).toBe(1e13);
	expect(amountBounds('KRW').max).toBe(1e12);
	expect(amountBounds('JPY').max).toBe(1e11);
});

test('an unknown code falls back to the generic bounds', () => {
	expect(amountBounds('XXX')).toEqual({ max: AMOUNT_MAX, min: AMOUNT_MIN });
});

test('amount accepts the inclusive generic bounds', () => {
	expect(normalizeAmount(AMOUNT_MIN, 'USD')).toBe(AMOUNT_MIN);
	expect(normalizeAmount(AMOUNT_MAX, 'USD')).toBe(AMOUNT_MAX);
});

test('amount rejects values outside the bounds', () => {
	expect(normalizeAmount(0.009, 'USD')).toBeUndefined();
	expect(normalizeAmount(0, 'USD')).toBeUndefined();
	expect(normalizeAmount(-5, 'USD')).toBeUndefined();
	expect(normalizeAmount(AMOUNT_MAX + 1, 'USD')).toBeUndefined();
	expect(normalizeAmount(1e21, 'USD')).toBeUndefined();
	expect(normalizeAmount(Number.MAX_VALUE, 'USD')).toBeUndefined();
});

test('amount rejects sub-unit precision', () => {
	expect(normalizeAmount(1.234, 'USD')).toBeUndefined();
	expect(normalizeAmount(0.1 + 0.2, 'USD')).toBeUndefined();
	expect(normalizeAmount(1.23, 'USD')).toBe(1.23);
});

test('BTC accepts satoshis and rejects anything finer or larger than its ceiling', () => {
	expect(normalizeAmount(1e-8, 'BTC')).toBe(1e-8);
	expect(normalizeAmount(0.00000001, 'BTC')).toBe(1e-8);
	expect(normalizeAmount(1e3, 'BTC')).toBe(1e3);
	expect(normalizeAmount(1e-9, 'BTC')).toBeUndefined();
	expect(normalizeAmount(1.5e-8, 'BTC')).toBeUndefined();
	expect(normalizeAmount(1001, 'BTC')).toBeUndefined();
	// The generic ceiling would be absurd for BTC.
	expect(normalizeAmount(1e9, 'BTC')).toBeUndefined();
});

test('a weak currency accepts an amount far above the generic ceiling', () => {
	expect(normalizeAmount(1e12, 'IDR')).toBe(1e12);
	expect(normalizeAmount(1e13, 'IDR')).toBe(1e13);
	expect(normalizeAmount(1e13 + 1, 'IDR')).toBeUndefined();
	expect(normalizeAmount(1e12, 'USD')).toBeUndefined();
});

test('amount rejects non-numbers and non-finite values', () => {
	for (const value of ['5', undefined, Number.NaN, Infinity, -Infinity, {}])
		expect(normalizeAmount(value, 'USD')).toBeUndefined();
});

test('email is trimmed and lowercased', () => {
	expect(normalizeEmail('  Alice@Example.COM ')).toBe('alice@example.com');
});

test('email rejects malformed and overlong values', () => {
	for (const value of ['not-an-email', '', 'a@b', 'a b@c.com', 5, undefined])
		expect(normalizeEmail(value)).toBeUndefined();
	expect(normalizeEmail(`${'a'.repeat(250)}@b.co`)).toBeUndefined();
});

test('gpg strips spaces and uppercases fingerprints, and keeps armored blocks verbatim', () => {
	expect(normalizeGpg('A'.repeat(40))).toBe('A'.repeat(40));
	expect(normalizeGpg('a'.repeat(64))).toBe('A'.repeat(64));
	expect(normalizeGpg('AB CD'.repeat(10))).toBe('ABCD'.repeat(10));
	expect(normalizeGpg(' ab cd '.repeat(10))).toBe('ABCD'.repeat(10));
	const armored =
		'-----BEGIN PGP PUBLIC KEY BLOCK-----\n\nmQINB...\n-----END PGP PUBLIC KEY BLOCK-----';
	expect(normalizeGpg(`  ${armored}  `)).toBe(armored);
});

test('gpg rejects junk, empty and oversized values', () => {
	for (const value of ['hello', '', '   ', 'x'.repeat(16_385), 5, undefined])
		expect(normalizeGpg(value)).toBeUndefined();
});

test('text is trimmed and capped, and keeps its line breaks', () => {
	expect(normalizeText('  Ada  ', MAX_NAME)).toBe('Ada');
	expect(normalizeText('  thanks\nfor the plugin  ', MAX_MESSAGE)).toBe('thanks\nfor the plugin');
	expect(normalizeText('a'.repeat(MAX_NAME), MAX_NAME)).toBe('a'.repeat(MAX_NAME));
	expect(normalizeText('a'.repeat(MAX_MESSAGE), MAX_MESSAGE)).toBe('a'.repeat(MAX_MESSAGE));
});

test('text rejects empty, oversized and non-string values', () => {
	for (const value of ['', '   ', 5, undefined]) {
		expect(normalizeText(value, MAX_NAME)).toBeUndefined();
		expect(normalizeText(value, MAX_MESSAGE)).toBeUndefined();
	}
	expect(normalizeText('a'.repeat(MAX_NAME + 1), MAX_NAME)).toBeUndefined();
	expect(normalizeText('a'.repeat(MAX_MESSAGE + 1), MAX_MESSAGE)).toBeUndefined();
});

test('register requires a catalogued currency when an amount is given', () => {
	expect(validateRegister({ amount: 5, email: 'a@b.co' })).toEqual({
		error: 'invalid_currency',
		ok: false,
	});
	expect(validateRegister({ amount: 5, currency: 'usd', email: 'a@b.co' })).toEqual({
		error: 'invalid_currency',
		ok: false,
	});
	expect(validateRegister({ amount: 5, currency: 'ZZZ', email: 'a@b.co' })).toEqual({
		error: 'invalid_currency',
		ok: false,
	});
});

test('register keeps a bare email and normalizes a full payload', () => {
	expect(validateRegister({ email: ' A@B.co ' })).toEqual({
		ok: true,
		value: { email: 'a@b.co' },
	});
	expect(
		validateRegister({
			amount: 12.5,
			currency: 'USD',
			email: 'a@b.co',
			gpg: 'A'.repeat(40),
			message: ' keep up the good work ',
			name: ' Ada ',
		}),
	).toEqual({
		ok: true,
		value: {
			amount: 12.5,
			currency: 'USD',
			email: 'a@b.co',
			gpg: 'A'.repeat(40),
			message: 'keep up the good work',
			name: 'Ada',
		},
	});
});

test('register rejects non-object bodies and bad fields', () => {
	expect(validateRegister([1, 2])).toEqual({ error: 'invalid_json', ok: false });
	expect(validateRegister({ email: 'nope' })).toEqual({ error: 'invalid_email', ok: false });
	expect(validateRegister({ amount: 0, currency: 'USD', email: 'a@b.co' })).toEqual({
		error: 'invalid_amount',
		ok: false,
	});
	expect(validateRegister({ email: 'a@b.co', gpg: 'hello' })).toEqual({
		error: 'invalid_gpg',
		ok: false,
	});
	expect(validateRegister({ email: 'a@b.co', name: '   ' })).toEqual({
		error: 'invalid_name',
		ok: false,
	});
	expect(validateRegister({ email: 'a@b.co', message: 'x'.repeat(1001) })).toEqual({
		error: 'invalid_message',
		ok: false,
	});
});

test('unregister only needs a valid email', () => {
	expect(validateUnregister({ email: ' A@B.co ' })).toEqual({
		ok: true,
		value: { email: 'a@b.co' },
	});
	expect(validateUnregister({ email: '' })).toEqual({ error: 'invalid_email', ok: false });
});

test('currency lookup and label', () => {
	expect(findCurrency('USD')?.region).toBe('US');
	expect(findCurrency('EUR')?.region).toBeUndefined();
	expect(findCurrency('nope')).toBeUndefined();
	expect(findCurrency(5)).toBeUndefined();
	expect(currencyLabel({ code: 'USD', region: 'US', sign: '$' })).toBe('US $');
	expect(currencyLabel({ code: 'BTC', sign: '₿' })).toBe('₿');
});
