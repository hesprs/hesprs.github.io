import { cloudflare } from '@cloudflare/vite-plugin';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const p = (path: string) => resolve(import.meta.dirname, path);

export default defineConfig({
	build: { minify: true },
	environments: { ssr: { build: { sourcemap: true } } },
	plugins: [cloudflare()],
	preview: { cors: false, host: '127.0.0.1', port: 8788 },
	resolve: { alias: { '@': p('src') } },
	server: { cors: false, host: '127.0.0.1', port: 8787 },
});
