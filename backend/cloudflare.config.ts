import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		compatibilityDate: '2026-12-01',
		entrypoint: 'src/index.ts',
		env: {
			DB: bindings.d1({
				id: '8a522fa9-c5c7-4b72-9998-d730be21a712',
				name: 'hesperi-support',
			}),
			READ_LIMITER: bindings.rateLimit({
				namespace: '1002',
				simple: { limit: 30, period: 60 },
			}),
			WRITE_LIMITER: bindings.rateLimit({
				namespace: '1001',
				simple: { limit: 3, period: 60 },
			}),
		},
		name: 'hesperi-support',
		observability: { enabled: true },
	},
});
