# How crawlers and buyers use ads.txt

## Crawling

1. The buyer (or a third-party crawler) builds a list of domains it sees in bid requests.
2. For each domain it requests `https://<root domain>/ads.txt` (falling back to HTTP and handling `www` as needed).
3. It follows redirects (at most one to a different root domain).
4. It parses the file, ignoring invalid lines, and stores the authorized `(ad system domain, account ID, relationship)` tuples.
5. If the root file declares `SUBDOMAIN=`, it also crawls those subdomains.
6. It recrawls regularly, respecting HTTP caching headers. Buyers commonly recrawl at least daily to weekly, so publishers should expect changes to take some time to be recognized.

## Interpreting results

| Crawl result | Typical buyer interpretation |
|---|---|
| `200` with valid records | Only listed sellers are authorized. |
| `200` with only the placeholder record | No seller is authorized. |
| `404` / no file | No ads.txt; many buyers then avoid or deprioritize the inventory. |
| `5xx` / timeout | Temporary error; buyers usually keep the last good copy for a while. |
| HTML page / login page | Invalid; treated like no file. |

## Matching a bid request

For a bid request on `site.domain = example.com` sold by `ssp.example` with seller ID `12345`:

1. Find `example.com`'s ads.txt.
2. Look for a record where field 1 is `ssp.example` and field 2 is `12345`.
3. If found, the seller is authorized. If the relationship is `DIRECT`, the buyer expects sellers.json to say `PUBLISHER`.
4. If the request has an schain, repeat for each node.

## For app inventory

1. Read `app.bundle` / `app.storeurl` from the bid request.
2. Look up the app store listing and its developer website.
3. Crawl `https://<developer website root>/app-ads.txt`.
4. Match as above.

## Practical consequences for publishers

- An ads.txt problem usually means a **drop in revenue**, because buyers stop bidding.
- Many SSPs refuse to send requests for domains that don't list them.
- Google Ad Manager and AdSense show warnings and may limit ad serving when ads.txt is missing or incomplete.
