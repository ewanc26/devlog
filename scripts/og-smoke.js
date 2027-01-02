// Calls the built /api/og endpoint and expects the site mark as SVG.
// Run after `pnpm build`. The endpoint serves static/favicon.svg until
// @ewanc26/og gains a resvg-wasm build that can run in a Worker; the
// previous version of this script imported the Vercel function output,
// which no longer exists.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const entry = path.resolve('.svelte-kit/output/server/entries/endpoints/api/og/_server.ts.js');
const { GET } = await import(pathToFileURL(entry));
const response = GET();
const body = await response.text();

assert.equal(response.status, 200, body.slice(0, 500));
assert.equal(response.headers.get('content-type'), 'image/svg+xml');
assert.ok(body.trimStart().startsWith('<svg'), 'not an SVG');
console.log(`/api/og returned a ${body.length} byte SVG`);
