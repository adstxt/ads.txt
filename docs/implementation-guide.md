# Implementation guide for publishers

A step-by-step checklist for creating, publishing and maintaining ads.txt.

## 1. Inventory your demand partners

List every company that sells your ad space programmatically:

- Ad servers with built-in exchanges (Google Ad Manager / AdX, AdSense)
- Header bidding partners (Prebid adapters, Amazon TAM/UAM, Index Exchange, Magnite, PubMatic, OpenX, etc.)
- Ad networks and monetization platforms (Ezoic, Mediavine, Raptive, Media.net, Taboola, Outbrain, etc.)
- Video and native partners
- Sales houses or agencies selling on your behalf

## 2. Get the exact lines from each partner

Every partner publishes the lines you need, usually in their dashboard or onboarding docs. Some managed platforms give you **one URL** that contains hundreds of lines and ask you to use it (often through a redirect or a managed ads.txt service).

Never invent account IDs. A typo means the line is useless.

## 3. Build the file

```
# ads.txt for example.com
OWNERDOMAIN=example.com
CONTACT=adops@example.com

# Google
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0

# Partner A
pubmatic.com, 156000, DIRECT, 5d62403b186f2ace

# Partner B (resold through their exchanges)
rubiconproject.com, 10000, RESELLER, 0bfd66d529a55807
```

Tips:

- Group lines by partner with comments so the file is easy to maintain.
- Add a date comment at the top when you update.
- Remove lines for partners you no longer work with.
- Remove exact duplicates.

## 4. Publish at the root

| Platform | How |
|---|---|
| Static hosting / any web server | Upload `ads.txt` to the web root. See [server-config](../examples/server-config/). |
| WordPress | Use an ads.txt plugin, or upload the file to the WordPress root (the folder that contains `wp-config.php`). See [wordpress.md](../examples/server-config/wordpress.md). |
| Blogger | Settings -> Monetization -> enable custom ads.txt. |
| Shopify | Shopify doesn't allow files at the root; create a URL redirect from `/ads.txt` to a hosted file, or use an ads.txt app. |
| Wix / Squarespace | Use the platform's built-in ads.txt setting where available (Wix has an ads.txt manager in its SEO settings). |
| Next.js / React / SPA | Put `ads.txt` in `public/` so it is served as a static file, not by the router. |
| Cloudflare / CDN | Make sure the CDN doesn't cache an HTML error page for `/ads.txt`, and that bot protection doesn't block crawlers. |

## 5. Verify

```bash
curl -sIL https://example.com/ads.txt
curl -sIL https://www.example.com/ads.txt
```

Check:

- [ ] Status `200`
- [ ] `Content-Type: text/plain`
- [ ] Body is the text file, not an HTML page
- [ ] Both bare and `www` hosts work (or redirect correctly)
- [ ] No login, cookie wall, geo-block or bot challenge in front of it

Then check the status in your partner dashboards (AdSense and Ad Manager report ads.txt status, for example).

## 6. Maintain

- Update the file whenever partners change.
- Review it at least every quarter.
- Watch partner dashboards for "unauthorized" or "missing lines" warnings.
- Keep `OWNERDOMAIN` consistent with what your partners publish in sellers.json.

## Subdomains

By default, crawlers check only the root domain. If `news.example.com` sells inventory with different partners:

1. Put an ads.txt at `https://news.example.com/ads.txt`.
2. Add `SUBDOMAIN=news.example.com` to `https://example.com/ads.txt`.

If you don't do this, crawlers use the root domain's file for the subdomain.

## Multiple domains

Each domain needs its own ads.txt. A common approach is to host one master file and serve the same content on every domain (or redirect each `/ads.txt` to it, keeping in mind the single off-domain redirect limit).
