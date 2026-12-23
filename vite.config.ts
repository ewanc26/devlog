import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-vercel';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { copyFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

// The runtime is pinned rather than inferred: adapter-vercel derives
// its default from the *building* machine's Node version and hard-fails
// on anything outside 20/22/24, so an unpinned build breaks on newer
// local Node installs and silently drifts when Vercel bumps its default.
const vercel = adapter({ runtime: 'nodejs22.x' });

// harfbuzzjs (used by satori, via @ewanc26/og) reads hb.wasm from disk at
// runtime in a way adapter-vercel's file tracing cannot see, so copy it in
// beside every traced hb.js. Does nothing if harfbuzzjs is not installed.
const adapterWithWasm: typeof vercel = {
	...vercel,
	async adapt(builder) {
		await vercel.adapt(builder);

		const functions = '.vercel/output/functions';
		// Not globSync, which skips dot directories such as node_modules/.pnpm.
		const hbjs = path.join('harfbuzzjs', 'hb.js');
		const files = readdirSync(functions, { recursive: true, encoding: 'utf8' });
		for (const file of files.filter((file) => file.endsWith(hbjs))) {
			// The function mirrors the repository layout from its `.func` root.
			const traced = path.join(path.dirname(file), 'hb.wasm');
			const source = traced.slice(traced.indexOf(`.func${path.sep}`) + '.func/'.length);
			copyFileSync(source, path.join(functions, traced));
		}
	}
};

export default defineConfig({
	// Tailwind v4 CSS-first processing, then SvelteKit's plugin
	plugins: [
		tailwindcss(),
		sveltekit({
			alias: { $lib: 'src/lib' },
			adapter: adapterWithWasm,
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
