# Cloudflare

## Make sure crawlers can reach the file

Bot protection can block ad crawlers, which then report "ads.txt not found".

- **Security -> WAF -> Custom rules**: add a rule that **skips** security features when
  `URI Path` equals `/ads.txt` or `/app-ads.txt`.
- If you use **Bot Fight Mode** or **Under Attack mode**, check that requests to `/ads.txt` aren't challenged.

## Caching

- Cache is fine, but use a short TTL (for example 1 hour) and **purge** `/ads.txt` after every change.
- Make sure an HTML error page is never cached for `/ads.txt`.

## Serving from a Cloudflare Worker

```js
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/ads.txt') {
      const body = [
        'OWNERDOMAIN=example.com',
        'google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0',
      ].join('\n') + '\n';
      return new Response(body, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }
    return fetch(request);
  },
};
```

## Verify

```bash
curl -sIL https://example.com/ads.txt -A "Mozilla/5.0 (compatible; ads.txt crawler)"
```
