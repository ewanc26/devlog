// Calls the built /api/og function and expects a PNG. Run after `pnpm build`.
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Run a copy outside the repository, so that files missing from the function
// cannot be picked up from the repository's own node_modules.
const dir = mkdtempSync(path.join(tmpdir(), 'og-smoke-'));
try {
	cpSync(realpathSync('.vercel/output/functions/api/og.func'), dir, {
		recursive: true,
		verbatimSymlinks: true
	});
	process.chdir(dir);
	const { default: fn } = await import(
		pathToFileURL(path.join(dir, '.svelte-kit/vercel-tmp/index.js'))
	);
	const response = await fn.fetch(
		new Request('https://example.com/api/og?title=Smoke%20test', {
			headers: { 'x-forwarded-for': '127.0.0.1' }
		})
	);
	const body = Buffer.from(await response.arrayBuffer());

	assert.equal(response.status, 200, body.toString().slice(0, 500));
	assert.equal(response.headers.get('content-type'), 'image/png');
	assert.equal(body.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'not a PNG');
	console.log(`/api/og returned a ${body.length} byte PNG`);
} finally {
	process.chdir(tmpdir());
	rmSync(dir, { recursive: true, force: true });
}
