# ads.txt file format

A plain-language guide to the ads.txt format, based on the IAB Tech Lab ads.txt specification (version 1.1). The [official specification](https://iabtechlab.com/ads-txt/) is the authoritative source.

## Location

| Rule | Detail |
|---|---|
| Path | `/ads.txt` at the **root** of the domain, e.g. `https://example.com/ads.txt` |
| Protocols | Serve over HTTPS; HTTP should also work or redirect to HTTPS |
| `www` vs bare domain | Crawlers usually try the root domain. Make sure both `example.com/ads.txt` and `www.example.com/ads.txt` return the file (or one redirects to the other) |
| Redirects | Redirects within the same root domain are fine. The spec allows only **one** redirect to a destination **outside** the original root domain |
| Status code | `200 OK`. A `404` means "no ads.txt" |
| Content type | `text/plain` (UTF-8 recommended) |
| Subdomains | Crawlers only check a subdomain if the root domain's ads.txt declares it with `SUBDOMAIN=` |

## File structure

The file is made of lines. Each line is one of:

1. A **data record** (an authorized seller)
2. A **variable** (`NAME=value`)
3. A **comment** (starts with `#`)
4. A blank line

Lines end with `LF` or `CRLF`. Whitespace around fields is ignored.

## Data records

```
<field 1>, <field 2>, <field 3>[, <field 4>][;<extension>]
```

| # | Field | Required | Description |
|---|---|---|---|
| 1 | **Domain of the advertising system** | Yes | The canonical domain of the SSP, exchange or network that the buyer connects to, e.g. `google.com`, `pubmatic.com`. Use the domain the ad system tells you to use, not your own domain. |
| 2 | **Publisher's account ID** | Yes | Your seller account ID **within that ad system**. It must match the seller ID in bid requests, and the `seller_id` in the ad system's sellers.json. |
| 3 | **Type of account / relationship** | Yes | `DIRECT` or `RESELLER` (case-insensitive). |
| 4 | **Certification authority ID** | No | The ad system's ID from a certification authority, usually its **TAG ID** (Trustworthy Accountability Group), e.g. `f08c47fec0942fa0` for Google. |

### DIRECT vs RESELLER

| Value | Meaning | Example |
|---|---|---|
| `DIRECT` | The publisher (the content owner) directly controls the account in field 2. | Your own AdSense / Ad Manager / PubMatic account. |
| `RESELLER` | The publisher has authorized **another company** to control that account and sell the inventory. | A sales house, a header bidding wrapper vendor, or an ad network that resells through an SSP. |

Using the wrong value is a common error: if a partner gives you a line marked `RESELLER`, keep it `RESELLER`.

### Extension fields

Anything after a `;` on a record line is an extension and is ignored by crawlers that do not understand it:

```
exchange.example, 12345, DIRECT, abc123def456;extension-data
```

### Inline comments

A `#` starts a comment, also at the end of a line:

```
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0 # Google Ad Manager
```

## Variables

Variables use the format `NAME=value`. Names are case-insensitive (but uppercase is the convention).

| Variable | Purpose | Example |
|---|---|---|
| `CONTACT` | How to contact the publisher about the file. Can be an email, URL or phone number. Can appear multiple times. | `CONTACT=adops@example.com` |
| `SUBDOMAIN` | Tells crawlers that a subdomain has its **own** ads.txt to crawl. Only valid in the root domain's file. | `SUBDOMAIN=news.example.com` |
| `INVENTORYPARTNERDOMAIN` | Points to the ads.txt / app-ads.txt of a partner that shares inventory with you (common in CTV, where ad slots are split between a channel and a platform). | `INVENTORYPARTNERDOMAIN=partner-network.example` |
| `OWNERDOMAIN` | *(1.1)* The business domain of the owner of this site. Should match the `domain` given for this publisher in the ad systems' sellers.json `PUBLISHER` entries. | `OWNERDOMAIN=example.com` |
| `MANAGERDOMAIN` | *(1.1)* The business domain of a company that manages (sells) this site's inventory, optionally with an ISO country code where that manager applies. | `MANAGERDOMAIN=saleshouse.example` or `MANAGERDOMAIN=saleshouse.example, CA` |

### OWNERDOMAIN and MANAGERDOMAIN in detail

These were added in ads.txt 1.1 so buyers can connect a domain to the legal entity that owns or sells it:

- A buyer looks up `seller_id` in an ad system's sellers.json and finds `"domain": "example.com"`.
- The buyer checks the site's ads.txt for `OWNERDOMAIN=example.com` (or a matching `MANAGERDOMAIN`).
- If they match, the buyer knows the seller account really belongs to the owner or authorized manager of the site.

`OWNERDOMAIN` should appear at most once. `MANAGERDOMAIN` can appear once globally plus once per country.

## No authorized sellers

If a domain shows no programmatic ads but you want to say so explicitly (to stop spoofers using it), publish a single placeholder record defined by the spec:

```
placeholder.example.com, placeholder, DIRECT, placeholder
```

An empty file or a file with only comments is **not** the same: some buyers treat a missing or empty file as "no restriction".

## Formatting rules (summary)

- One record per line, fields separated by commas.
- Whitespace around fields is ignored; empty lines are allowed.
- `#` starts a comment.
- Only ASCII is safe in fields; save the file as UTF-8 without a BOM.
- Domains in field 1 should be lowercase and without `http://`, `www.` or paths.
- Duplicate lines are harmless but add noise; remove them.
- No HTML, no JSON, no quotes.

## Annotated example

```
# ads.txt for example.com
# Updated 2026-12-02

OWNERDOMAIN=example.com
MANAGERDOMAIN=saleshouse.example
CONTACT=adops@example.com
SUBDOMAIN=news.example.com

# Our own accounts
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
pubmatic.com, 156000, DIRECT, 5d62403b186f2ace

# Sold by our sales house through these exchanges
rubiconproject.com, 10000, RESELLER, 0bfd66d529a55807
openx.com, 540000000, RESELLER, 6a698e2ec38604c6
```

See more in [examples/ads.txt/](../examples/ads.txt/).
