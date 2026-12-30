import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-cloudflare';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	// Tailwind v4 CSS-first processing, then SvelteKit's plugin
	plugins: [
		tailwindcss(),
		sveltekit({
			alias: { $lib: 'src/lib' },
			// Cloudflare Workers: prerendered routes are static assets, the
			// rest run in a Worker. Moved off Vercel after its Hobby
			// account-level disable took every deployment to 402.
			adapter: adapter(),
			// All content is pre-rendered at build time; warn rather than fail on
			// expected edge cases like missing IDs in heading anchors.
			prerender: {
				handleHttpError: 'warn',
				handleMissingId: 'warn',
				entries: ['*']
			}
		})
	]
});
