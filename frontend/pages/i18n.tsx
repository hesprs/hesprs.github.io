import type { CardsTranslations } from '@/components/LandingCards.vue';
import type { SupportTranslations } from '@/components/SupportForm.vue';

type Translations = CardsTranslations & SupportTranslations;

export const en: Translations = {
	amountLabel: 'Intended amount (optional)',
	back: 'Back',
	contactMe: 'Contact Me',
	copyEmail: 'Copy Email',
	copyGpgFingerprint: 'Copy GPG Fingerprint',
	countLine: (count) => (
		<>
			<strong class="stat-num">{count}</strong> people have expressed interest in helping.
		</>
	),
	currencyLabel: 'Currency',
	emailLabel: 'Email address',
	emailPlaceholder: 'you@example.com',
	errorAmount: ({ min, max }) => {
		const fmt = new Intl.NumberFormat('en', { maximumFractionDigits: 20 });
		return `Enter an amount between ${fmt.format(min)} and ${fmt.format(max)}.`;
	},
	errorCurrency: 'Choose a currency for the amount.',
	errorEmail: 'Enter a valid email address.',
	errorGpg: 'Enter a 40 or 64 hex digit fingerprint, or an armored PGP public key block.',
	errorMessage: 'Enter a message of at most 1,000 characters.',
	errorName: 'Enter a name of at most 100 characters.',
	errorNetwork: 'The request failed. Please try again.',
	errorRateLimited: 'Too many attempts. Please wait a minute and try again.',
	favoriteArtStyles: (
		<>
			<span class="tip">Favorite Art Styles</span>
			<span class="title large">Neo-Classicism</span>
			<span class="title">and Brutalism / Futurism</span>
		</>
	),
	formTitle: 'Leave your email',
	gpgLabel: 'GPG fingerprint or public key (optional)',
	gpgPlaceholder: 'GPG fingerprint or public key, used to encrypt my reply with PGP/MIME.',
	helloHesperus: (
		<>
			<span class="title">
				Hello 👋
				<br />I am Hēsperus
			</span>
			<span class="text">
				High school student • OSS developer
				<br />
				Futuristic visionary • Classics enthusiast
			</span>
		</>
	),
	learnMoreTypes: (
		<>
			Learn more about{' '}
			<a href="https://www.enneagraminstitute.com/type-5/" target="_blank">
				Type-5
			</a>{' '}
			and{' '}
			<a href="https://www.16personalities.com/intj-personality" target="_blank">
				INTJ
			</a>
		</>
	),
	localePrefix: '',
	messageLabel: 'Message (optional)',
	messagePlaceholder: 'Anything you would like to tell me.',
	moreAboutMe: 'More About Me',
	moreOptions: 'More options',
	nameHesperus: (
		<>
			<span class="tip">About My Name</span>
			<br />
			<span class="text">
				<em>Hēsperus</em>, in Greek mythology, is the name of <strong>planet Venus</strong>{' '}
				appearing in the twilight.
			</span>
			<span class="text">
				<code>Hesprs</code> is often used as my social media identifiers. While the website
				name <code>Hēsperī</code> means "About Hēsperus".
			</span>
		</>
	),
	nameLabel: 'Preferred name (optional)',
	namePlaceholder: 'What should I call you?',
	personality: 'Personality',
	perspectiveList: {
		antiRace: {
			name: 'Anti-Racism',
			title: 'All races are hallucinations, we share the same identity - the humans.',
		},
		cosmopolitan: {
			name: 'Cosmopolitanism',
			title: 'A home world with unified goals, and the path open to the stars.',
		},
		decentralization: {
			name: 'Decentralization',
			title: 'Breaking the monopolies of truth and access; a web built by many, owned by none',
		},
		equality: {
			name: 'Equality of Opportunity',
			title: 'The heirs of kings, the kids from slums, all have a equal start.',
		},
		freeCulture: {
			name: 'Free Culture Movement',
			title: 'Intellectual creations should not be enclosed by walls, everyone should have the autonomy to access, modify, and share.',
		},
		tech: {
			name: 'Techno-Progressivism',
			title: 'Since the beginning of time, our universe has been destined onto an eternal odyssey of progress.',
		},
	},
	perspectives: 'Perspectives',
	privacy: [
		'This form collects your email address. The optional fields add the name you would like me to use, a message, the amount and currency you intend to donate, and a GPG fingerprint or public key. The data is stored in a Cloudflare D1 database and used for one purpose: contacting you when I am able to receive donations. If you provide a GPG key, I will use it to encrypt my reply with PGP/MIME.',
		"Your email address and all optional data are deleted when I send that reply, or as soon as you submit an unregister request on this page. The data is stored on Cloudflare's infrastructure. I do not sell it, disclose it to anyone else, or use it for any other purpose. The public counter on this page shows only the total number of registrations. No payment is processed here.",
	],
	privacySummary: 'Used only to contact you. Deleted after my reply, or when you unregister.',
	privacyTitle: 'Privacy policy',
	projectList: {
		consensia: 'A high-performance blockchain architecture with asynchronous execution.',
		jsonCanvasViewer: 'An extensible front-end viewer for JSON Canvas.',
		jupyterBun: 'A JavaScript/TypeScript Jupyter Notebook kernel powered by Bun.',
		pointeract:
			'A tiny, tree-shakable TypeScript gesture recognizer, a modern Hammer.js alternative.',
		syncEngine:
			'A fast and extensible Obsidian plugin that syncs your vault with your own cloud.',
		synthKernel: 'A TypeScript architecture for type-safe, scalable modular monoliths.',
		trito: 'A drop-in replacement for the VitePress default theme, with unique aesthetics.',
	},
	registering: 'Registering',
	seeMyProjects: 'See My Projects',
	skillsTools: 'Skills & Tools',
	stellaris: (
		<>
			<span class="tip">Favorite Game</span>
			<span class="title large">Stellaris</span>
			<span class="image-desc">
				"Our fleets will blot out the sun, as many suns as it takes."
			</span>
		</>
	),
	submit: 'Register',
	success: 'Thank you. I will contact you when I am able to receive payments.',
	tagline: 'Support my open-source work.',
	unregister: 'Unregister',
	unregisterDone: 'If that address was registered, it has been removed.',
	unregisterSubmit: 'Unregister',
	unregisterTitle: 'Remove your registration',
	victorianEra: (
		<>
			<span class="tip">Favorite Historical Period</span>
			<span class="title large">Victorian Era</span>
			<span class="image-desc">"It was the best of times, it was the worst of times."</span>
		</>
	),
	why: (
		<>
			I am a high-school student. I cannot hold a bank card or use any other financial
			service, so <strong>I cannot receive donations at the moment</strong>. This page
			registers your interest. Leave your email address, and I will contact you when I am able
			to receive payments.
		</>
	),
};

export const zh: Translations = {
	amountLabel: '意向金额（选填）',
	back: '返回',
	contactMe: '联系我',
	copyEmail: '复制邮箱',
	copyGpgFingerprint: '复制 GPG 指纹',
	countLine: (count) => (
		<>
			已有 <strong class="stat-num">{count}</strong> 人表示愿意提供帮助。
		</>
	),
	currencyLabel: '币种',
	emailLabel: '邮箱地址',
	emailPlaceholder: 'you@example.com',
	errorAmount: ({ min, max }) => {
		const fmt = new Intl.NumberFormat('zh-Hans', { maximumFractionDigits: 20 });
		return `请输入 ${fmt.format(min)} 到 ${fmt.format(max)} 之间的金额。`;
	},
	errorCurrency: '请为金额选择币种。',
	errorEmail: '请输入有效的邮箱地址。',
	errorGpg: '请输入 40 或 64 位十六进制指纹，或 ASCII 装甲的 PGP 公钥块。',
	errorMessage: '请输入不超过 1000 个字符的留言。',
	errorName: '请输入不超过 100 个字符的称呼。',
	errorNetwork: '请求失败，请重试。',
	errorRateLimited: '尝试次数过多，请等待一分钟后重试。',
	favoriteArtStyles: (
		<>
			<span class="tip">喜爱的艺术风格</span>
			<span class="title large">新古典主义</span>
			<span class="title">粗野主义 / 未来主义</span>
		</>
	),
	formTitle: '留下你的邮箱',
	gpgLabel: 'GPG 指纹或公钥（选填）',
	gpgPlaceholder: 'GPG 指纹或公钥，若提供，将用于以 PGP/MIME 加密我的回信。',
	helloHesperus: (
		<>
			<span class="title">
				你好 👋
				<br />
				我是 Hēsperus
			</span>
			<span class="text">
				高中生 • 开源开发者
				<br />
				未来主义者 • 古典文化爱好者
			</span>
		</>
	),
	learnMoreTypes: (
		<>
			进一步了解{' '}
			<a href="https://www.enneagraminstitute.com/type-5/" target="_blank">
				Type-5
			</a>{' '}
			和{' '}
			<a href="https://www.16personalities.com/intj-personality" target="_blank">
				INTJ
			</a>
		</>
	),
	localePrefix: '/zh-Hans',
	messageLabel: '留言（选填）',
	messagePlaceholder: '想对我说的话。',
	moreAboutMe: '更多关于我',
	moreOptions: '更多选项',
	nameHesperus: (
		<>
			<span class="tip">关于我的名字</span>
			<br />
			<span class="text">
				<em>Hēsperus</em> 在希腊神话中，是暮色里出现的 <strong>金星</strong> 的名字。
			</span>
			<span class="text">
				<code>Hesprs</code> 常作为我在社交媒体上的标识。而网站名
				<code>Hēsperī</code> 意为“关于 Hēsperus”。
			</span>
		</>
	),
	nameLabel: '称呼（选填）',
	namePlaceholder: '我该如何称呼你？',
	personality: '性格特质',
	perspectiveList: {
		antiRace: { name: '反种族主义', title: '所有种族都是幻象，我们共享同一身份——人类。' },
		cosmopolitan: { name: '世界主义', title: '一个拥有共同目标的地球家园，并向星辰敞开道路。' },
		decentralization: {
			name: '去中心化',
			title: '打破对真相与访问的垄断；一个由众人共建、无人独占的网络。',
		},
		equality: { name: '机会平等', title: '帝王之后与贫民之子，皆有平等的起点。' },
		freeCulture: {
			name: '自由文化运动',
			title: '智力成果不应被高墙围困，每个人都应拥有访问、修改和分享的自由。',
		},
		tech: { name: '技术进步主义', title: '自时间之初，我们的宇宙便已踏上永无止境的进步之旅。' },
	},
	perspectives: '理念立场',
	privacy: [
		'本表单收集你的邮箱地址。选填项还会收集你希望我使用的称呼、留言、你打算捐赠的金额与币种，以及 GPG 指纹或公钥。数据存储于 Cloudflare D1 数据库，仅用于一个目的：在我能够接收捐赠时与你联系。若你提供了 GPG 密钥，我会用 PGP/MIME 加密回信。',
		'你的邮箱地址及全部选填数据，在我发出回信时删除；你通过本页面提交取消登记请求后，也会立即删除。数据存储在 Cloudflare 的基础设施上。我不会出售这些数据，不会向其他任何人披露，也不会将其用于任何其他用途。本页面的公开计数只显示登记总数。本页面不处理任何付款。',
	],
	privacySummary: '仅用于与你联系。在我回信后，或你取消登记时删除。',
	privacyTitle: '隐私政策',
	projectList: {
		consensia: '具有异步执行能力的高性能区块链架构。',
		jsonCanvasViewer: '可扩展的 JSON Canvas 前端查看器。',
		jupyterBun: '基于 Bun 的 JavaScript/TypeScript Jupyter 内核。',
		pointeract:
			'仅 1KB 核心、可摇树优化的 TypeScript 手势识别器，是现代化的 Hammer.js 替代方案。',
		syncEngine: '一款快速的 Obsidian 插件，将你的仓库与自有基础设施同步。',
		synthKernel: '面向类型安全、可扩展模块化单体的 TypeScript 架构。',
		trito: 'VitePress 默认主题的即插即用替代品，拥有独特美学。',
	},
	registering: '登记中',
	seeMyProjects: '我的项目',
	skillsTools: '技能与工具',
	stellaris: (
		<>
			<span class="tip">最喜爱的游戏</span>
			<span class="title large">群星</span>
			<span class="image-desc">“我们的舰队遮天蔽日，无论天上有多少个太阳。”</span>
		</>
	),
	submit: '登记',
	success: '谢谢你。等我能够收款时，我会与你联系。',
	tagline: '支持我的开源工作。',
	unregister: '取消登记',
	unregisterDone: '若该邮箱曾登记，现已删除。',
	unregisterSubmit: '取消登记',
	unregisterTitle: '删除你的登记',
	victorianEra: (
		<>
			<span class="tip">最钟爱的历史时期</span>
			<span class="title large">维多利亚时代</span>
			<span class="image-desc">“这是最好的时代，也是最坏的时代。”</span>
		</>
	),
	why: (
		<>
			我是一名高中生，无法持有银行卡，也无法使用任何其他金融服务，因此
			<strong>目前无法接收捐赠</strong>
			。本页面登记你的意向：留下邮箱地址，等我能够收款时，我会与你联系。
		</>
	),
};
