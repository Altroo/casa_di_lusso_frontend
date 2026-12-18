import { isIP } from 'node:net';

const endpoints = new Map([
	['contact', 'contact/'],
	['newsletter', 'newsletter/'],
	['unsubscribe', 'newsletter/unsubscribe/'],
]);
const backend = process.env.NEXT_PUBLIC_BACKEND_API ?? 'http://localhost:8008';

export async function POST(request: Request, { params }: { params: Promise<{ kind: string }> }) {
	const target = endpoints.get((await params).kind);
	if (!target) return Response.json({ ok: false }, { status: 404 });

	const headers = new Headers({ 'Content-Type': 'application/json', Accept: 'application/json' });
	const clientIp = request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim();
	if (clientIp && isIP(clientIp)) headers.set('X-Forwarded-For', clientIp);
	try {
		const upstream = await fetch(backend.replace(/\/$/, '') + '/api/website/' + target, {
			method: 'POST',
			headers,
			body: await request.text(),
			redirect: 'error',
			signal: AbortSignal.any([request.signal, AbortSignal.timeout(10000)]),
		});
		const retryAfter = upstream.headers.get('retry-after');
		return Response.json({ ok: upstream.ok }, {
			status: upstream.status,
			headers: retryAfter ? { 'Retry-After': retryAfter } : undefined,
		});
	} catch {
		return Response.json({ ok: false }, { status: 502 });
	}
}
