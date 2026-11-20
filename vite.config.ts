import adapter from '@sveltejs/adapter-netlify';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';
import type { UserConfig } from 'vite';
import { imagetools } from 'vite-imagetools';

const globalStyles = fileURLToPath(new URL('./src/style/global.scss', import.meta.url));

const config: UserConfig = {
	css: {
		preprocessorOptions: {
			scss: {
				additionalData: `@import '${globalStyles}';`,
				// TODO: migrate the stylesheets from @import to @use before Dart Sass 3.0 removes @import
				silenceDeprecations: ['import']
			}
		}
	},
	plugins: [
		imagetools(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			preprocess: vitePreprocess(),
			adapter: adapter(),
			csp: {
				mode: 'hash',
				// FIX: remove unsafe-inline from style-src when the following issue is solved: https://github.com/sveltejs/svelte/issues/6662
				directives: {
					'default-src': ['none'],
					'connect-src': ['self'],
					'script-src': ['self'],
					'img-src': ['self', 'data:'],
					'font-src': ['self'],
					'frame-src': ['none'],
					'base-uri': ['none'],
					'frame-ancestors': ['none'],
					'style-src': ['self', 'unsafe-inline'],
					'form-action': ['none'],
					'object-src': ['none']
				}
			}
		})
	]
};

export default config;
