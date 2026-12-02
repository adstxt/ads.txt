# Next.js

## Static file (simplest)

Put the file in `public/`:

```
public/
  ads.txt
  app-ads.txt
```

Next.js serves it at `/ads.txt` with `text/plain`. Nothing else is needed.

## Generated at request time (App Router)

Use this when the content comes from a CMS or environment variable.

`app/ads.txt/route.ts`:

```ts
export const revalidate = 3600; // re-generate at most once an hour

export async function GET() {
  const lines = [
    'OWNERDOMAIN=example.com',
    'google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
```

## Checks

- Middleware (`middleware.ts`) that handles auth, i18n or redirects must skip `/ads.txt` and `/app-ads.txt`. For example, exclude them in the `matcher`:

  ```ts
  export const config = {
    matcher: ['/((?!ads\\.txt|app-ads\\.txt|_next|favicon\\.ico).*)'],
  };
  ```

- i18n routing must not redirect `/ads.txt` to `/en/ads.txt`.
