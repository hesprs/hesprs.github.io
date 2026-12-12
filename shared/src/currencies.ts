export type Currency = {
	code: string;
	region?: string;
	sign: string;
	/**
	 * Overrides for the generic amount bounds, only where the generic range misfits. `min` is the
	 * smallest denomination (one cent, one satoshi), so it also fixes the allowed precision: no
	 * separate decimals field is needed.
	 */
	min?: number;
	max?: number;
};

export type AmountBounds = { min: number; max: number };

export const AMOUNT_MIN = 1e-2;
export const AMOUNT_MAX = 1e9;

/**
 * Order-of-magnitude sanity bounds, not exchange-rate accurate. A currency whose unit is worth far
 * less than a dollar needs a higher ceiling so a large donation still fits; a currency worth far
 * more needs a lower ceiling, and BTC needs satoshi precision.
 */
export const CURRENCIES: ReadonlyArray<Currency> = [
	{ code: 'USD', region: 'US', sign: '$' },
	{ code: 'EUR', sign: '€' },
	{ code: 'GBP', region: 'GB', sign: '£' },
	{ code: 'CNY', region: 'CN', sign: '¥' },
	{ code: 'JPY', max: 1e11, region: 'JP', sign: '¥' },
	{ code: 'HKD', region: 'HK', sign: '$' },
	{ code: 'TWD', region: 'TW', sign: '$' },
	{ code: 'AUD', region: 'AU', sign: '$' },
	{ code: 'CAD', region: 'CA', sign: '$' },
	{ code: 'SGD', region: 'SG', sign: '$' },
	{ code: 'KRW', max: 1e12, region: 'KR', sign: '₩' },
	{ code: 'CHF', region: 'CH', sign: 'Fr' },
	{ code: 'INR', region: 'IN', sign: '₹' },
	{ code: 'RUB', max: 1e11, region: 'RU', sign: '₽' },
	{ code: 'BRL', region: 'BR', sign: 'R$' },
	{ code: 'MXN', region: 'MX', sign: '$' },
	{ code: 'ZAR', region: 'ZA', sign: 'R' },
	{ code: 'SEK', region: 'SE', sign: 'kr' },
	{ code: 'NOK', region: 'NO', sign: 'kr' },
	{ code: 'DKK', region: 'DK', sign: 'kr' },
	{ code: 'PLN', region: 'PL', sign: 'zł' },
	{ code: 'CZK', region: 'CZ', sign: 'Kč' },
	{ code: 'HUF', max: 1e11, region: 'HU', sign: 'Ft' },
	{ code: 'TRY', region: 'TR', sign: '₺' },
	{ code: 'UAH', region: 'UA', sign: '₴' },
	{ code: 'ILS', region: 'IL', sign: '₪' },
	{ code: 'AED', region: 'AE', sign: 'د.إ' },
	{ code: 'SAR', region: 'SA', sign: '﷼' },
	{ code: 'EGP', region: 'EG', sign: '£' },
	{ code: 'NGN', max: 1e12, region: 'NG', sign: '₦' },
	{ code: 'KES', max: 1e11, region: 'KE', sign: 'Sh' },
	{ code: 'GHS', region: 'GH', sign: '₵' },
	{ code: 'MAD', region: 'MA', sign: 'د.م.' },
	{ code: 'PKR', max: 1e11, region: 'PK', sign: '₨' },
	{ code: 'BDT', max: 1e11, region: 'BD', sign: '৳' },
	{ code: 'LKR', max: 1e11, region: 'LK', sign: 'Rs' },
	{ code: 'NPR', max: 1e11, region: 'NP', sign: 'Rs' },
	{ code: 'THB', region: 'TH', sign: '฿' },
	{ code: 'MYR', region: 'MY', sign: 'RM' },
	{ code: 'PHP', region: 'PH', sign: '₱' },
	{ code: 'IDR', max: 1e13, region: 'ID', sign: 'Rp' },
	{ code: 'VND', max: 1e13, region: 'VN', sign: '₫' },
	{ code: 'NZD', region: 'NZ', sign: '$' },
	{ code: 'ARS', max: 1e12, region: 'AR', sign: '$' },
	{ code: 'CLP', max: 1e12, region: 'CL', sign: '$' },
	{ code: 'COP', max: 1e12, region: 'CO', sign: '$' },
	{ code: 'PEN', region: 'PE', sign: 'S/' },
	{ code: 'BTC', max: 1e3, min: 1e-8, sign: '₿' },
];

export function currencyLabel(c: Currency): string {
	return c.region === undefined ? c.sign : `${c.region} ${c.sign}`;
}

export function findCurrency(code: unknown): Currency | undefined {
	return typeof code === 'string' ? CURRENCIES.find((c) => c.code === code) : undefined;
}

export function amountBounds(code: string): AmountBounds {
	const c = findCurrency(code);
	const min = c?.min ?? AMOUNT_MIN;
	return { max: c?.max ?? AMOUNT_MAX, min };
}
