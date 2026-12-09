<template>
	<div class="about-content first" style="grid-template-columns: 2fr 3fr">
		<article v-fade-in-view class="s-card card-enhance hello">
			<component :is="i18n.helloHesperus" />
		</article>
		<article
			v-fade-in-view
			class="s-card card-enhance swap"
			@mouseenter="pause"
			@mouseleave="resume"
		>
			<div
				class="face name img-mask"
				:class="{ top: active === 0, cut: active !== 0 }"
				:inert="active !== 0"
			>
				<component :is="i18n.nameHesperus" />
			</div>
			<div
				class="face contact"
				:class="{ top: active === 1, cut: active !== 1 }"
				:inert="active !== 1"
			>
				<span class="tip">{{ i18n.contactMe }}</span>
				<div class="split">
					<div class="half">
						<component
							class="glyph"
							:class="{ ok: copied === 'email' }"
							:is="copied === 'email' ? IconCheck : IconMail"
							:size="44"
							:stroke-width="1.5"
						/>
						<button class="s-card concave hover" type="button" @click="copy('email')">
							{{ i18n.copyEmail }}
						</button>
					</div>
					<div class="half">
						<component
							class="glyph"
							:class="{ ok: copied === 'gpg' }"
							:is="copied === 'gpg' ? IconCheck : IconFingerprint"
							:size="44"
							:stroke-width="1.5"
						/>
						<button class="s-card concave hover" type="button" @click="copy('gpg')">
							{{ i18n.copyGpgFingerprint }}
						</button>
					</div>
				</div>
			</div>
		</article>
	</div>
	<h2 class="upper">{{ i18n.seeMyProjects }}</h2>
	<div class="about-content projects" style="grid-template-columns: 1fr 1fr">
		<a
			v-for="(project, key) in projects"
			:key="key"
			:href="`${i18n.localePrefix}${project.link}`"
			><article v-fade-in-view class="s-card card-enhance hover">
				<span class="logo-frame s-card concave">
					<img
						v-if="typeof project.logo === 'string'"
						class="logo"
						:src="project.logo"
						:alt="`${project.title} Logo`"
					/>
					<component v-else :is="project.logo" class="logo" />
				</span>
				<div class="info">
					<span class="title large">{{ project.title }}</span>
					<span class="description">{{ i18n.projectList[key] }}</span>
				</div>
			</article>
		</a>
	</div>
	<h2 class="upper">{{ i18n.moreAboutMe }}</h2>
	<div class="about-content" style="grid-template-columns: 2fr 3fr">
		<article v-fade-in-view class="s-card card-enhance personality">
			<span class="tip">{{ i18n.personality }}</span>
			<br />
			<div class="box">
				<div class="item s-card concave">
					<span class="tip">Enneagram Type</span>
					<span class="title">
						Type
						<span class="title large">5</span>
						<span class="title large" style="font-size: 20px">w4</span>
					</span>
				</div>
				<div class="item s-card concave">
					<span class="tip">MBTI</span>
					<span class="title large"> INTJ<span style="font-size: 20px">-T</span></span>
				</div>
			</div>
			<span class="more"><component :is="i18n.learnMoreTypes" /></span>
		</article>
		<article v-fade-in-view class="s-card card-enhance skills">
			<span class="tip">{{ i18n.skillsTools }}</span>
			<br />
			<div class="skills-list">
				<a
					v-for="(item, index) in skills"
					:key="index"
					:style="{ '--color': item.color }"
					:href="item.link"
					class="skills-item"
					target="_blank"
				>
					<component class="skills-logo" :is="item.icon" />
					{{ item.name }}
				</a>
			</div>
		</article>
	</div>
	<div class="about-content" style="grid-template-columns: 3fr 2fr">
		<article v-fade-in-view class="s-card card-enhance art img-mask">
			<component :is="i18n.favoriteArtStyles" />
		</article>
		<article v-fade-in-view class="s-card card-enhance perspectives">
			<span class="tip">{{ i18n.perspectives }}</span>
			<br />
			<div class="skills-list">
				<div
					v-for="(icon, key) in perspectives"
					:key="key"
					class="skills-item"
					:title="i18n.perspectiveList[key].title"
				>
					<component class="icon" :is="icon" />
					<span class="skills-name">{{ i18n.perspectiveList[key].name }}</span>
				</div>
			</div>
		</article>
	</div>
	<div class="about-content" style="grid-template-columns: 1fr 1fr">
		<article v-fade-in-view class="s-card card-enhance like image era">
			<component :is="i18n.victorianEra" />
		</article>
		<article v-fade-in-view class="s-card card-enhance like image game">
			<component :is="i18n.stellaris" />
		</article>
	</div>
</template>

<script lang="ts" setup>
import vFadeInView from '$/composables/fade-in-view';
import {
	IconApiBook,
	IconBlendMode,
	IconBrandBlender,
	IconBrandFigma,
	IconBrandGit,
	IconBrandJavascript,
	IconBrandNodejs,
	IconBrandPython,
	IconBrandReact,
	IconBrandSass,
	IconBrandTypescript,
	IconBrandVue,
	IconBurger,
	IconCell,
	IconCheck,
	IconCircleDashedLetterT,
	IconCreativeCommons,
	IconCurrencyEthereum,
	IconFileCode,
	IconFingerprint,
	IconLinkDollar,
	IconMail,
	IconPuzzle,
	IconRobot,
	IconSettingsBolt,
	IconSnowflake,
	IconTopologyStar,
	IconWorldMap,
} from '@tabler/icons-vue';
import { onMounted, onUnmounted, ref } from 'vue';
import type { JSX } from 'vue/jsx-runtime';

export type CardsTranslations = {
	localePrefix: string;
	contactMe: string;
	copyEmail: string;
	copyGpgFingerprint: string;
	helloHesperus: JSX.Element;
	nameHesperus: JSX.Element;
	learnMoreTypes: JSX.Element;
	seeMyProjects: string;
	moreAboutMe: string;
	personality: string;
	skillsTools: string;
	favoriteArtStyles: JSX.Element;
	perspectives: string;
	perspectiveList: Record<keyof typeof perspectives, { name: string; title: string }>;
	projectList: Record<keyof typeof projects, string>;
	victorianEra: JSX.Element;
	stellaris: JSX.Element;
};

const skills = [
	{
		color: '#EFD81C',
		icon: IconBrandJavascript,
		link: 'https://developer.mozilla.org/docs/Web/JavaScript',
		name: 'JavaScript',
	},
	{
		color: '#3178C6',
		icon: IconBrandTypescript,
		link: 'https://www.typescriptlang.org/',
		name: 'TypeScript',
	},
	{ color: '#CF649A', icon: IconBrandSass, link: 'https://sass-lang.com/', name: 'SCSS' },
	{ color: '#41b883', icon: IconBrandVue, link: 'https://vuejs.org/', name: 'Vue' },
	{ color: '#58c4dc', icon: IconBrandReact, link: 'https://react.dev/', name: 'React' },
	{ color: '#3776AB', icon: IconBrandPython, link: 'https://www.python.org/', name: 'Python' },
	{ color: '#F05032', icon: IconBrandGit, link: 'https://git-scm.com/', name: 'Git' },
	{ color: '#0C8CE9', icon: IconBrandFigma, link: 'https://www.figma.com', name: 'Figma' },
	{ color: '#F4792B', icon: IconBrandBlender, link: 'https://www.blender.org/', name: 'Blender' },
	{ color: '#000000', icon: IconRobot, link: 'https://agentskills.io/', name: 'Agent Harness' },
	{ color: '#67d55e', icon: IconPuzzle, link: 'https://wxt.dev/', name: 'Browser Extension' },
	{
		color: '#f37726',
		icon: IconFileCode,
		link: 'https://jupyter.org/',
		name: 'Jupyter Notebook',
	},
	{ color: '#4d6fb7', icon: IconSnowflake, link: 'https://nixos.org/', name: 'NixOS' },
	{ color: '#417e38', icon: IconBrandNodejs, link: 'https://nodejs.org/', name: 'Node.js' },
	{ color: '#f472b6', icon: IconBurger, link: 'https://bun.com/', name: 'Bun' },
	{
		color: '#6c24e0',
		icon: IconCurrencyEthereum,
		link: 'https://bitcoin.org/bitcoin.pdf',
		name: 'Blockchain',
	},
	{
		color: '#ff1e56',
		icon: IconCircleDashedLetterT,
		link: 'https://turborepo.dev/',
		name: 'Turborepo',
	},
];

// oxlint-disable-next-line sort-keys
const perspectives = {
	cosmopolitan: IconWorldMap,
	freeCulture: IconCreativeCommons,
	decentralization: IconTopologyStar,
	equality: IconBlendMode,
	antiRace: IconCell,
	tech: IconSettingsBolt,
};

// oxlint-disable-next-line sort-keys
const projects = {
	syncEngine: {
		link: '/projects/sync-engine',
		logo: 'https://sync.consensia.cc/logo.svg',
		title: 'Sync Engine',
	},
	jsonCanvasViewer: {
		link: '/projects/json-canvas-viewer',
		logo: 'https://github.com/hesprs/json-canvas-viewer/raw/main/assets/logo.svg',
		title: 'JSON Canvas Viewer',
	},
	pointeract: {
		link: '/projects/pointeract',
		logo: 'https://pointeract.consensia.cc/logo.svg',
		title: 'Pointeract',
	},
	synthKernel: {
		link: '/researches/synthkernel',
		logo: 'https://github.com/hesprs/synthkernel/raw/main/assets/logo.svg',
		title: 'SynthKernel',
	},
	trito: {
		link: '/projects/trito',
		logo: 'https://github.com/hesprs/vitepress-theme-trito/raw/main/assets/logo.svg',
		title: 'Trito',
	},
	jupyterBun: { link: '/projects/jupyter-bun', logo: IconApiBook, title: 'Jupyter Bun' },
	consensia: { link: '/researches/consensia', logo: IconLinkDollar, title: 'Consensia' },
};

defineProps<{ i18n: CardsTranslations }>();

const active = ref(0);
const copied = ref<'email' | 'gpg' | undefined>();
let timer: number | undefined;
let tickTimer: number | undefined;

const HOLD_MS = 6000;

function swap() {
	active.value = 1 - active.value;
}

function pause() {
	window.clearInterval(timer);
	timer = undefined;
}

function resume() {
	timer ??= window.setInterval(swap, HOLD_MS);
}

onMounted(resume);
onUnmounted(pause);

const contactKey = 'Hesperus';
const unveil = (encoded: string) =>
	[...atob(encoded)]
		.map((c, i) =>
			String.fromCharCode(c.charCodeAt(0) ^ contactKey.charCodeAt(i % contactKey.length)),
		)
		.join('');
const contact = {
	email: unveil('IAAAAAAAAAAIBhweFhcbACEEXRMG'),
	gpg: unveil('DFVFNUVANkZ7RTE1XEtVMH5QQ1BXQzZKaEVDMVBLVUN4XTVQUURCMWhRSzVRUjNLfSA='),
};

async function copy(key: 'email' | 'gpg') {
	await navigator.clipboard.writeText(contact[key]);
	copied.value = key;
	window.clearTimeout(tickTimer);
	tickTimer = window.setTimeout(() => {
		copied.value = undefined;
	}, 1600);
}
</script>

<style lang="scss">
.landing-cards {
	h2 {
		font-size: 2rem;
		line-height: 1.2em;
		font-weight: 600;
		&.upper {
			margin-top: 48px;
			margin-bottom: 28px;
			@media (min-width: 640px) {
				margin-top: 64px;
			}
		}
	}

	code {
		border-radius: 4px;
		padding: 3px 6px;
		background-color: var(--vp-code-bg);
		transition:
			color 0.25s,
			background-color 0.5s;
	}

	.about-content {
		display: grid;
		grid-template-columns: auto auto;
		gap: 20px;
		margin-bottom: 20px;
		article {
			position: relative;
			display: flex;
			flex-direction: column;
			width: 100%;
			padding: 1.2rem 2rem;
			overflow: hidden;
			line-height: normal;
			gap: 12px;
			--title: 32px;
			--title-large: 50px;
			@media (max-width: 960px) {
				padding-left: 20px;
				padding-right: 20px;
				--title: 24px;
				--title-large: 42px;
			}
			> * {
				z-index: 2;
			}
			.tip {
				font-size: 14px;
				opacity: 0.8;
				line-height: 1;
			}
			.title {
				font-size: var(--title);
				font-weight: 800;
				line-height: 1.2;
				&.large {
					color: var(--vp-c-brand-1);
					font-size: var(--title-large);
					font-family: var(--vp-font-family-serif);
				}
			}
			.text {
				line-height: 1.5;
			}
			&.child {
				background-color: transparent;
				border: none;
				box-shadow: none;
				padding: 0;
				gap: 20px;
				.s-card {
					height: 100%;
				}
			}
			&.hello {
				justify-content: center;
				padding: 2rem;
				color: #fff;
				background-image: linear-gradient(120deg, #5b27ff 0%, #00d4ff 100%);
				background-size: 200% 200%;
				animation: gradientFlow 6s ease infinite;
				@media (max-width: 768px) {
					padding: 1.2em;
					align-items: center;
					.text,
					.title {
						text-align: center;
					}
				}
			}
			&.personality {
				.more {
					margin-top: auto;
					font-size: 14px;
					color: var(--vp-c-text-2);
					a {
						color: var(--vp-c-text-2);
						text-decoration: underline;
						&:hover {
							color: var(--color);
						}
					}
				}
				.box {
					display: flex;
					gap: 12px;
					flex-direction: column;
					@media (max-width: 767px) {
						flex-direction: row;
					}
					.item {
						padding-left: 24px;
						padding-right: 24px;
						position: relative;
						width: 100%;
						padding: 1.2rem 2rem;
						gap: 12px;
						@media (max-width: 767px) {
							padding-left: 16px;
							padding-right: 16px;
						}
						display: flex;
						flex-direction: column;
					}
				}
			}
			&.skills,
			&.perspectives {
				.skills-list {
					display: flex;
					flex-direction: row;
					flex-wrap: wrap;
					gap: 10px;
					.skills-item {
						display: flex;
						align-items: center;
						text-decoration: none;
						padding: 8px 12px 8px 8px;
						background-color: var(--vp-c-bg);
						border: 1px solid var(--vp-c-border);
						box-shadow: 0 8px 12px -4px var(--main-border-shadow);
						color: var(--vp-c-text);
						&:hover {
							color: var(--vp-c-brand-1);
						}
						transition:
							background-color 0.3s,
							color 0.3s;
						.skills-logo {
							width: 32px;
							height: 32px;
							padding: 4px;
							overflow: visible;
							margin-right: 8px;
							border-radius: 50%;
							background-color: var(--color);
							color: #fff;
						}
					}
				}
			}
			&.skills .skills-item {
				font-weight: bold;
				border-radius: 40px;
				&:hover {
					background-color: var(--main-card-background);
				}
			}
			&.perspectives .skills-list {
				gap: 8px;
				.skills-item {
					padding: 4px 6px 4px 4px !important;
					font-size: small;
					font-weight: normal !important;
					border-radius: 10px;
					> .icon {
						margin-right: 6px;
					}
				}
			}
			&.art::before {
				background-image: url('https://img1.tucang.cc/api/image/show/cdd588f39829ebdd5789fea6d59ffccb');
			}
			&.like {
				--height: 400px;
				@media (max-width: 768px) {
					--height: 300px;
				}
				height: var(--height);
			}
			&.image {
				.image-desc {
					width: 100%;
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;
					margin-top: auto;
				}
				&::before {
					content: '';
					background-position: center;
					background-size: cover;
					position: absolute;
					width: 100%;
					bottom: 0;
					box-shadow:
						inset 0 -70px 204px 10px var(--color),
						inset 0 0 12px 5px rgba(0, 0, 0, 0.8);
					height: calc(var(--height) - var(--title-large) - 64px);
					left: 0;
					z-index: 0;
				}
			}
			&.era {
				--color: #ffc6b2;
				.dark & {
					--color: #4b2c15;
				}
				&::before {
					background-image: url('https://img1.tucang.cc/api/image/show/c4ef2176f9edfdf5dddedaa61550191f');
				}
			}
			&.game {
				--color: #afb7ff;
				.dark & {
					--color: #0c0e20;
				}
				&::before {
					background-image: url('https://img1.tucang.cc/api/image/show/5c14493b7d55f92cba7d46ce3a3c4d2b');
				}
			}
		}
		article.swap {
			display: grid;
			padding: 0;
			.face {
				grid-area: 1 / 1;
				position: relative;
				display: flex;
				flex-direction: column;
				gap: 12px;
				padding: 1.2rem 2rem;
				clip-path: polygon(0 0, 115% 0, 100% 100%, -15% 100%);
				transition: clip-path 0.6s ease-out;
				> * {
					z-index: 2;
				}
				@media (max-width: 960px) {
					padding-left: 20px;
					padding-right: 20px;
				}
				&.top {
					z-index: 3;
				}
				&.name {
					padding-right: 30%;
					&::before {
						background-image: url('/hesprs.jpg');
					}
					// exits rightward on the contact's left-to-right sweep
					&.cut {
						clip-path: polygon(115% 0, 115% 0, 100% 100%, 100% 100%);
					}
				}
				&.contact {
					.split {
						display: flex;
						align-items: stretch;
						flex: 1;
					}
					.half {
						flex: 1;
						min-width: 0;
						display: flex;
						flex-direction: column;
						justify-content: center;
						align-items: center;
						gap: 16px;
					}
					.half + .half {
						border-left: 1px solid var(--vp-c-border);
						margin-left: 1.75rem;
						padding-left: 1.75rem;
					}
					.glyph {
						color: var(--vp-c-brand-1);
						transition: color 0.25s;
						&.ok {
							color: var(--vp-c-success-1);
						}
					}
					button {
						border: none;
						font-family: inherit;
						font-size: 13px;
						font-weight: 600;
						color: var(--vp-c-text-2);
						padding: 8px 10px;
						transition:
							color 0.3s,
							outline-color 0.3s;
						&:hover {
							color: var(--vp-c-brand-1);
						}
					}
					// exits leftward on the name's right-to-left sweep
					&.cut {
						clip-path: polygon(0 0, 0% 0, -15% 100%, 0 100%);
					}
				}
			}
			@media (prefers-reduced-motion: reduce) {
				.face {
					transition: none;
				}
			}
		}
		&.projects {
			article {
				display: grid;
				grid-template-areas: 'logo info';
				grid-template-columns: auto 1fr;
				column-gap: 20px;
				padding: 1.2rem 2rem;
				color: var(--vp-c-text);
				text-decoration: none;
				height: 100%;
				@media (max-width: 960px) {
					padding: 1.2rem 20px;
				}
				.logo-frame {
					grid-area: logo;
					align-self: center;
					display: flex;
					align-items: center;
					justify-content: center;
					width: 120px;
					height: 120px;
					padding: 16px;
					@media (max-width: 960px) {
						width: 96px;
						height: 96px;
						padding: 12px;
					}
					.logo {
						width: 100%;
						height: 100%;
						object-fit: contain;

						stroke-width: 1.5;
					}
				}
				.info {
					grid-area: info;
					display: flex;
					flex-direction: column;
					.title {
						margin-top: auto;
						margin-bottom: 8px;
						font-size: var(--title);
					}
					.description {
						margin-bottom: auto;
						color: var(--vp-c-text-2);
						line-height: 1.5;
					}
				}
			}
		}
		&:last-child {
			margin-bottom: 0;
		}
		@media (max-width: 768px) {
			display: flex;
			flex-direction: column;
		}
	}
	.first {
		margin-top: 48px;
		@media (min-width: 640px) {
			margin-top: 64px;
		}
	}
	.img-mask::before {
		content: '';
		position: absolute;
		top: 0;
		right: 0;
		width: 50%;
		height: 100%;
		background-size: cover;
		background-position: center;
		mask-image: linear-gradient(to left, rgba(0, 0, 0, 0.7), transparent);
		pointer-events: none;
		z-index: 1;
	}
}
</style>
