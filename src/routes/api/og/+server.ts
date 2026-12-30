/**
 * OpenGraph image endpoint.
 *
 * @ewanc26/og renders with @resvg/resvg-js, a native Node module that
 * cannot run in a Cloudflare Worker, so until that package gains a
 * resvg-wasm build this serves the site mark for every page. The
 * title/description query params are accepted and ignored so existing
 * og:image URLs keep working.
 */
import faviconSvg from '../../../../static/favicon.svg?raw';

export const prerender = false;

export function GET() {
	return new Response(faviconSvg, {
		headers: {
			'content-type': 'image/svg+xml',
			'cache-control': 'public, max-age=86400'
		}
	});
}
