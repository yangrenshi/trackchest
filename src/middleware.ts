import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

const CRAWLERS =
  /chatgpt-user|oai-searchbot|gptbot|perplexity-user|perplexitybot|claude-user|claude-searchbot|claudebot|bingbot|googlebot|applebot|duckduckbot|duckassistbot|yandexbot|meta-externalagent|bytespider/i;
const ASSET = /\.(?!(?:html?|txt|xml|md)$)[a-z0-9]{1,8}$/i;

export function middleware(req: NextRequest, event: NextFetchEvent) {
  const ua = req.headers.get('user-agent') ?? '';
  const path = req.nextUrl.pathname;
  if (
    (req.method === 'GET' || req.method === 'HEAD') &&
    CRAWLERS.test(ua) &&
    !path.startsWith('/api/') &&
    !path.startsWith('/_') &&
    !ASSET.test(path) &&
    process.env.PVUV_SITE &&
    process.env.PVUV_INGEST_TOKEN
  ) {
    const ip =
      req.headers.get('x-real-ip') ??
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    event.waitUntil(
      fetch(
        `https://api.pvuv.ai/v1/sites/${process.env.PVUV_SITE}/crawler_hits`,
        {
          method: 'POST',
          headers: {
            authorization: `Bearer ${process.env.PVUV_INGEST_TOKEN}`,
            'content-type': 'application/json',
          },
          body: JSON.stringify({ hits: [{ ua, path, ip, ts: Date.now() }] }),
          signal: AbortSignal.timeout(3000),
        },
      ).catch(() => {}),
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
