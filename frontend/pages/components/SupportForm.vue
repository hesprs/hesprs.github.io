<script lang="ts" setup>
import vFadeInView from '@/composables/fade-in-view';
import { fetchCount, registerSupport, unregister } from '@/composables/support-api';
import { amountBounds, CURRENCIES, currencyLabel } from '@repo/shared/currencies';
import {
	MAX_EMAIL,
	MAX_GPG,
	MAX_MESSAGE,
	MAX_NAME,
	validateRegister,
	validateUnregister,
} from '@repo/shared/validate';
import {
	IconArrowLeft,
	IconCheck,
	IconChevronDown,
	IconCoin,
	IconHeartHandshake,
	IconLoader2,
	IconMail,
	IconShieldLock,
	IconUsers,
} from '@tabler/icons-vue';
import { useData } from 'vitepress';
import { onMounted, ref } from 'vue';
import type { AmountBounds } from '@repo/shared/currencies';
import type { JSX } from 'vue/jsx-runtime';

export type SupportTranslations = {
	amountLabel: string;
	back: string;
	countLine: (count: number) => JSX.Element;
	currencyLabel: string;
	emailLabel: string;
	emailPlaceholder: string;
	errorAmount: (bounds: AmountBounds) => string;
	errorCurrency: string;
	errorEmail: string;
	errorGpg: string;
	errorMessage: string;
	errorName: string;
	errorNetwork: string;
	errorRateLimited: string;
	formTitle: string;
	gpgLabel: string;
	gpgPlaceholder: string;
	messageLabel: string;
	messagePlaceholder: string;
	moreOptions: string;
	nameLabel: string;
	namePlaceholder: string;
	privacy: [string, string];
	privacySummary: string;
	privacyTitle: string;
	registering: string;
	submit: string;
	success: string;
	tagline: string;
	unregister: string;
	unregisterDone: string;
	unregisterSubmit: string;
	unregisterTitle: string;
	why: JSX.Element;
};

type Field = 'amount' | 'email' | 'gpg' | 'message' | 'name';

// Blank optional inputs are omitted; anything else is left for the validator to judge.
function optional(text: string): string | undefined {
	return text.trim() === '' ? undefined : text;
}

// Which input an error code belongs to. Codes outside this map are not about a field.
const FIELD_FOR: Record<string, Field> = {
	invalid_amount: 'amount',
	invalid_currency: 'amount',
	invalid_email: 'email',
	invalid_gpg: 'gpg',
	invalid_message: 'message',
	invalid_name: 'name',
};

const { i18n } = defineProps<{ i18n: SupportTranslations }>();
const { frontmatter } = useData();

const mode = ref<'register' | 'unregister'>('register');
const email = ref('');
const amount = ref('');
const currency = ref('USD');
const gpg = ref('');
const name = ref('');
const message = ref('');
const count = ref<number>();
const errors = ref<Partial<Record<Field, string>>>({});
const apiError = ref<string>();
const sending = ref(false);
const done = ref(false);
const moreOpen = ref(false);

onMounted(async () => {
	const region = new Intl.DateTimeFormat().resolvedOptions().locale.split('-')[1]?.toUpperCase();
	const home = region === undefined ? undefined : CURRENCIES.find((c) => c.region === region);
	currency.value = home?.code ?? 'USD';
	try {
		count.value = await fetchCount();
	} catch {
		// The counter is a passive stat; omit it when the worker is unreachable.
	}
});

// The worker owns the rules, so the form asks it the same question through the shared
// validators and sends back exactly what they accepted.
function draft() {
	return {
		amount: amount.value === '' ? undefined : Number(amount.value),
		currency: currency.value,
		email: email.value,
		gpg: optional(gpg.value),
		message: optional(message.value),
		name: optional(name.value),
	};
}

function messageFor(code: string): string {
	const messages: Record<string, string> = {
		invalid_amount: i18n.errorAmount(amountBounds(currency.value)),
		invalid_currency: i18n.errorCurrency,
		invalid_email: i18n.errorEmail,
		invalid_gpg: i18n.errorGpg,
		invalid_message: i18n.errorMessage,
		invalid_name: i18n.errorName,
		rate_limited: i18n.errorRateLimited,
	};
	return messages[code] ?? i18n.errorNetwork;
}

async function submit() {
	apiError.value = undefined;
	errors.value = {};
	const result =
		mode.value === 'register'
			? validateRegister(draft())
			: validateUnregister({ email: email.value });
	if (!result.ok) {
		const field = FIELD_FOR[result.error];
		if (field === undefined) apiError.value = messageFor(result.error);
		else errors.value = { [field]: messageFor(result.error) };
		return;
	}
	sending.value = true;
	try {
		await (mode.value === 'register'
			? registerSupport(result.value)
			: unregister(result.value.email));

		if (count.value !== undefined) count.value += mode.value === 'register' ? 1 : -1;
		done.value = true;
	} catch (error) {
		apiError.value = messageFor((error as Error).message);
	} finally {
		sending.value = false;
	}
}

function showForm(next: 'register' | 'unregister') {
	mode.value = next;
	done.value = false;
	errors.value = {};
	apiError.value = undefined;
}

function switchMode() {
	showForm(mode.value === 'register' ? 'unregister' : 'register');
}
</script>

<template>
	<div class="support-page">
		<header v-fade-in-view class="hero">
			<h1 class="title">{{ frontmatter.title }}</h1>
			<p class="tagline">{{ i18n.tagline }}</p>
		</header>

		<article v-fade-in-view class="s-card card-enhance why">
			<div v-if="count !== undefined" class="stat s-card concave">
				<IconUsers :size="18" :stroke-width="1.8" />
				<span><component :is="i18n.countLine(count)" /></span>
			</div>
			<div class="why-row">
				<IconHeartHandshake class="why-icon" :size="30" :stroke-width="1.5" />
				<p><component :is="i18n.why" /></p>
			</div>
		</article>

		<article v-if="done" class="s-card card-enhance done">
			<span class="done-badge">
				<IconCheck :size="34" :stroke-width="2" />
			</span>
			<p>{{ mode === 'register' ? i18n.success : i18n.unregisterDone }}</p>
			<button class="link" type="button" @click="showForm('register')">
				<IconArrowLeft :size="14" :stroke-widtch="2" />
				{{ i18n.back }}
			</button>
		</article>

		<form
			v-else
			v-fade-in-view
			novalidate
			class="s-card card-enhance form"
			@submit.prevent="submit"
		>
			<h2 class="form-title">
				{{ mode === 'register' ? i18n.formTitle : i18n.unregisterTitle }}
			</h2>

			<div class="field">
				<label for="support-email">{{ i18n.emailLabel }}</label>
				<div class="input-email s-card concave" :class="{ invalid: errors.email }">
					<IconMail class="input-icon" :size="18" :stroke-width="1.8" />
					<input
						id="support-email"
						v-model="email"
						type="email"
						required
						:maxlength="MAX_EMAIL"
						autocomplete="email"
						:placeholder="i18n.emailPlaceholder"
						:aria-invalid="errors.email ? 'true' : undefined"
						@input="errors.email = undefined"
					/>
				</div>
				<p v-if="errors.email" class="error">{{ errors.email }}</p>
			</div>

			<div
				v-if="mode === 'register'"
				class="more s-card concave"
				:class="{ hover: !moreOpen, open: moreOpen }"
			>
				<button
					class="more-head"
					type="button"
					:aria-expanded="moreOpen"
					aria-controls="support-more"
					@click="moreOpen = !moreOpen"
				>
					<IconCoin :size="18" :stroke-width="1.8" />
					<span>{{ i18n.moreOptions }}</span>
					<IconChevronDown class="chev" :size="16" :stroke-width="2" />
				</button>
				<div id="support-more" class="more-body" :inert="!moreOpen">
					<div class="more-clip">
						<div class="options">
							<div class="field">
								<label for="support-name">{{ i18n.nameLabel }}</label>
								<div class="input-wrap" :class="{ invalid: errors.name }">
									<input
										id="support-name"
										v-model="name"
										type="text"
										:maxlength="MAX_NAME"
										autocomplete="name"
										:placeholder="i18n.namePlaceholder"
										:aria-invalid="errors.name ? 'true' : undefined"
										@input="errors.name = undefined"
									/>
								</div>
								<p v-if="errors.name" class="error">{{ errors.name }}</p>
							</div>

							<div class="field">
								<label for="support-amount">{{ i18n.amountLabel }}</label>
								<div class="input-wrap amount" :class="{ invalid: errors.amount }">
									<div class="currency">
										<select v-model="currency" :aria-label="i18n.currencyLabel">
											<option
												v-for="c in CURRENCIES"
												:key="c.code"
												:value="c.code"
											>
												{{ currencyLabel(c) }}
											</option>
										</select>
										<IconChevronDown
											class="chev"
											:size="16"
											:stroke-width="2"
										/>
									</div>
									<input
										id="support-amount"
										v-model="amount"
										type="text"
										inputmode="decimal"
										placeholder="5.00"
										:aria-invalid="errors.amount ? 'true' : undefined"
										@input="errors.amount = undefined"
									/>
								</div>
								<p v-if="errors.amount" class="error">{{ errors.amount }}</p>
							</div>

							<div class="field">
								<label for="support-message">{{ i18n.messageLabel }}</label>
								<div
									class="input-wrap textarea"
									:class="{ invalid: errors.message }"
								>
									<textarea
										id="support-message"
										v-model="message"
										rows="4"
										:maxlength="MAX_MESSAGE"
										:placeholder="i18n.messagePlaceholder"
										:aria-invalid="errors.message ? 'true' : undefined"
										@input="errors.message = undefined"
									></textarea>
								</div>
								<p v-if="errors.message" class="error">{{ errors.message }}</p>
							</div>

							<div class="field">
								<label for="support-gpg">{{ i18n.gpgLabel }}</label>
								<div class="input-wrap textarea" :class="{ invalid: errors.gpg }">
									<textarea
										id="support-gpg"
										v-model="gpg"
										rows="5"
										:maxlength="MAX_GPG"
										:placeholder="i18n.gpgPlaceholder"
										:aria-invalid="errors.gpg ? 'true' : undefined"
										@input="errors.gpg = undefined"
									></textarea>
								</div>
								<p v-if="errors.gpg" class="error">{{ errors.gpg }}</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			<section v-if="mode === 'register'" class="privacy">
				<div class="privacy-head">
					<IconShieldLock :size="18" :stroke-width="1.8" />
					<span>{{ i18n.privacySummary }}</span>
				</div>
				<details class="policy">
					<summary>
						<span>{{ i18n.privacyTitle }}</span>
						<IconChevronDown class="chev" :size="14" :stroke-width="2" />
					</summary>
					<p v-for="(paragraph, index) in i18n.privacy" :key="index">{{ paragraph }}</p>
				</details>
			</section>

			<p v-if="apiError" class="error banner">{{ apiError }}</p>

			<button class="submit" type="submit" :disabled="sending">
				<IconLoader2 v-if="sending" class="spin" :size="18" :stroke-width="2" />
				<IconHeartHandshake v-else :size="18" :stroke-width="1.8" />
				<span>{{
					sending
						? i18n.registering
						: mode === 'register'
							? i18n.submit
							: i18n.unregisterSubmit
				}}</span>
			</button>
		</form>

		<button
			v-if="!done || mode === 'register'"
			class="link toggle"
			type="button"
			@click="switchMode"
		>
			<IconArrowLeft v-if="mode === 'unregister'" :size="14" :stroke-width="2" />
			{{ mode === 'register' ? i18n.unregister : i18n.back }}
		</button>
	</div>
</template>

<style lang="scss" scoped>
.support-page {
	display: grid;
	gap: 24px;
	max-width: 800px;
	margin: 0 auto;
	padding: 32px 24px 0;
}

.hero {
	display: grid;
	gap: 12px;
	justify-items: center;
	text-align: center;
}

.title {
	margin: 0;
	font-family: var(--vp-font-family-serif);
	font-size: 2.75rem;
	font-weight: 800;
	line-height: 1.1;
}

.tagline {
	margin: 0;
	color: var(--vp-c-text-2);
	font-size: 1.05rem;
}

.stat {
	display: inline-flex;
	align-items: center;
	gap: 8px;
	padding: 10px 20px;
	border-radius: 999px;
	color: var(--vp-c-text-2);
	font-size: 0.9rem;

	svg {
		color: var(--vp-c-brand-1);
		flex-shrink: 0;
	}

	:deep(.stat-num) {
		font-family: var(--vp-font-family-serif);
		font-size: 1.15em;
		font-weight: 800;
		color: var(--vp-c-brand-1);
	}
}

.why {
	display: grid;
	gap: 16px;
	justify-items: center;
	padding: 1.5rem;
}

.why-row {
	display: flex;
	align-items: flex-start;
	gap: 16px;

	p {
		margin: 0;
		line-height: 1.65;
	}
}

.why-icon {
	flex-shrink: 0;
	margin-top: 2px;
	color: var(--vp-c-brand-1);
}

.form {
	display: grid;
	gap: 20px;
	padding: 1.75rem;
}

.form-title {
	margin: 0;
	font-size: 1.3rem;
	font-weight: 700;
}

.field {
	display: grid;
	gap: 6px;
}

label {
	font-size: 0.85rem;
	font-weight: 600;
	color: var(--vp-c-text-2);
}

.input-email {
	align-items: center;
	display: flex;
	gap: 10px;
	padding: 0 16px;
	&:focus-within {
		outline-color: var(--vp-c-brand-1);
	}
	&.invalid {
		outline-color: var(--vp-c-danger-1);
	}
	svg:first-child {
		color: var(--vp-c-brand-1);
	}
}

.input-wrap {
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 0 14px;
	border: 1px solid var(--vp-c-border);
	border-radius: 12px;
	background: var(--vp-c-bg);
	transition:
		border-color 0.25s,
		box-shadow 0.25s;

	&:focus-within {
		border-color: var(--vp-c-brand-1);
		box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
	}

	&.invalid {
		border-color: var(--vp-c-danger-1);
	}

	&.textarea {
		padding: 0;
	}
}

.input-icon {
	flex-shrink: 0;
	color: var(--vp-c-text-2);
}

input,
textarea {
	width: 100%;
	border: none;
	background: transparent;
	color: var(--vp-c-text-1);
	font: inherit;
	outline: none;
}

input {
	padding: 12px 0;
}

textarea {
	padding: 12px 14px;
	resize: vertical;
	line-height: 1.5;
}

.amount {
	gap: 0;
	padding: 0;

	.currency {
		position: relative;
		display: flex;
		align-items: center;
		flex-shrink: 0;
	}

	select {
		appearance: none;
		field-sizing: content;
		padding: 12px 24px 12px 14px;
		border: none;
		background: transparent;
		color: var(--vp-c-text-1);
		font: inherit;
		cursor: pointer;
		outline: none;
	}

	.chev {
		position: absolute;
		top: 50%;
		right: 4px;
		transform: translateY(-50%);
		pointer-events: none;
		color: var(--vp-c-text-2);
	}

	input {
		padding: 12px 14px 12px 6px;
	}
}

.error {
	margin: 0;
	font-size: 0.8rem;
	color: var(--vp-c-danger-1);
}

.banner {
	padding: 10px 14px;
	border: 1px solid var(--vp-c-danger-1);
	border-radius: 10px;
	font-size: 0.85rem;
}

.more {
	padding: 0;

	.more-head {
		display: flex;
		align-items: center;
		gap: 10px;
		width: 100%;
		padding: 12px 16px;
		border: none;
		background: none;
		color: var(--vp-c-text-2);
		font: inherit;
		font-size: 0.9rem;
		font-weight: 600;
		cursor: pointer;

		svg:first-child {
			color: var(--vp-c-brand-1);
		}

		.chev {
			margin-left: auto;
			transition: transform 0.25s;
		}
	}

	&.open .more-head .chev {
		transform: rotate(180deg);
	}

	.more-body {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.3s;
	}

	&.open .more-body {
		grid-template-rows: 1fr;
	}

	.more-clip {
		overflow: hidden;
		min-height: 0;
	}

	.options {
		display: grid;
		gap: 18px;
		padding: 4px 16px 16px;
	}
}

.privacy {
	display: grid;
	gap: 12px;
}

.privacy-head {
	display: flex;
	align-items: center;
	gap: 8px;
	font-size: 0.85rem;
	color: var(--vp-c-text-2);

	svg {
		flex-shrink: 0;
		color: var(--vp-c-success-1);
	}
}

.policy {
	summary {
		display: flex;
		align-items: center;
		gap: 6px;
		cursor: pointer;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--vp-c-brand-1);
		list-style: none;

		&::-webkit-details-marker {
			display: none;
		}
	}

	.chev {
		transition: transform 0.25s;
	}

	&[open] .chev {
		transform: rotate(180deg);
	}

	p {
		margin: 10px 0 0;
		font-size: 0.82rem;
		line-height: 1.6;
		color: var(--vp-c-text-2);
	}
}

.submit {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	width: 100%;
	padding: 0 24px;
	border: 1px solid var(--vp-button-brand-border);
	border-radius: 24px;
	background-color: var(--vp-button-brand-bg);
	color: var(--vp-button-brand-text);
	font-family: inherit;
	font-size: 16px;
	font-weight: 600;
	line-height: 46px;
	cursor: pointer;
	box-shadow: var(--vp-shadow-1);
	transition:
		color 0.25s,
		border-color 0.25s,
		background-color 0.25s;

	&:hover:not(:disabled) {
		border-color: var(--vp-button-brand-hover-border);
		background-color: var(--vp-button-brand-hover-bg);
		color: var(--vp-button-brand-hover-text);
	}

	&:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}
}

.spin {
	animation: spin 1s linear infinite;
}

@keyframes spin {
	to {
		transform: rotate(360deg);
	}
}

.done {
	display: grid;
	gap: 16px;
	justify-items: center;
	padding: 2.25rem;
	text-align: center;

	p {
		margin: 0;
		line-height: 1.6;
	}
}

.done-badge {
	display: grid;
	place-items: center;
	width: 64px;
	height: 64px;
	border-radius: 50%;
	background: var(--vp-c-success-soft);
	color: var(--vp-c-success-1);
}

.link {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	padding: 0;
	border: none;
	background: none;
	color: var(--vp-c-brand-1);
	font: inherit;
	font-size: 0.9rem;
	cursor: pointer;

	&:hover {
		text-decoration: underline;
	}
}

.toggle {
	justify-self: center;
}

@media (max-width: 640px) {
	.support-page {
		padding: 28px 16px 48px;
	}

	.title {
		font-size: 2.1rem;
	}

	.form,
	.why {
		padding: 1.25rem;
	}
}

@media (prefers-reduced-motion: reduce) {
	.spin {
		animation: none;
	}

	.more .more-head .chev,
	.policy .chev,
	.input-wrap,
	.submit {
		transition: none;
	}

	.more .more-body {
		transition: none;
	}
}
</style>
