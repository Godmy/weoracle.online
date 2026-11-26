import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { createRequire } from 'node:module';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, searchForWorkspaceRoot } from 'vite';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const builtLibrary = dirname(createRequire(import.meta.url).resolve('stylist-svelte'));

export default defineConfig({
	plugins: [sveltekit()],
	resolve: {
		// One Svelte runtime for the site and the installed library.
		dedupe: ['svelte', '@sveltejs/kit', 'marked', 'maplibre-gl']
	},
	server: {
		port: 5179,
		strictPort: true,
		fs: { allow: [searchForWorkspaceRoot(projectRoot), builtLibrary] }
	}
});
