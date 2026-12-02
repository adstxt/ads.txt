# sellers.json

**sellers.json** is published by an **ad system** (SSP, exchange, ad network) and lists the companies behind each seller account ID it uses. It was released by IAB Tech Lab in 2019.

ads.txt tells buyers "seller account 12345 on `ssp.example` may sell my inventory". sellers.json tells buyers "seller account 12345 on `ssp.example` belongs to Example Media Inc."

## Location

```
https://<ad system domain>/sellers.json
```

The domain must match the domain used in field 1 of ads.txt lines, e.g. `pubmatic.com` -> `https://pubmatic.com/sellers.json`.

## Top-level fields

| Field | Required | Description |
|---|---|---|
| `version` | Yes | Spec version, `"1.0"`. |
| `sellers` | Yes | Array of seller objects. |
| `contact_email` | Recommended | Contact for questions about the file. |
| `contact_address` | Recommended | Postal address of the ad system. |
| `identifiers` | Recommended | Array of `{ "name", "value" }` IDs for the ad system itself, e.g. `{ "name": "TAG-ID", "value": "5d62403b186f2ace" }`. |
| `ext` | No | Extensions. |

## Seller object fields

| Field | Required | Description |
|---|---|---|
| `seller_id` | Yes | The account ID. Must match field 2 in ads.txt and `sid` in schain. |
| `seller_type` | Yes | `PUBLISHER`, `INTERMEDIARY` or `BOTH`. |
| `name` | Yes, unless confidential | Legal business name of the seller. |
| `domain` | Yes, unless confidential (if the seller has a domain) | Business domain of the seller. Should match `OWNERDOMAIN` / `MANAGERDOMAIN` in ads.txt. |
| `is_confidential` | No | `1` if name and domain are hidden. Default `0`. Discouraged; many buyers penalize confidential sellers. |
| `is_passthrough` | No | `1` if the seller is an intermediary that passes payments through without taking ownership (rare). |
| `comment` | No | Free-text note. |
| `ext` | No | Extensions. |

### seller_type

| Value | Meaning |
|---|---|
| `PUBLISHER` | The seller owns the inventory (it appears as `DIRECT` in the publisher's ads.txt). |
| `INTERMEDIARY` | The seller resells inventory it does not own (`RESELLER` in ads.txt). |
| `BOTH` | The account sells both owned and resold inventory. |

## How buyers cross-check

```
ads.txt on news.example:
  ssp.example, 12345, DIRECT, abc123
  OWNERDOMAIN=newsgroup.example

sellers.json on ssp.example:
  { "seller_id": "12345", "seller_type": "PUBLISHER",
    "name": "News Group Ltd", "domain": "newsgroup.example" }

Check 1: seller 12345 is listed in ads.txt                     -> authorized
Check 2: DIRECT in ads.txt <-> PUBLISHER in sellers.json       -> consistent
Check 3: sellers.json domain == OWNERDOMAIN                    -> owner verified
```

## Example

See [examples/sellers.json/sellers.json](../examples/sellers.json/sellers.json).

## Real-world files

- PubMatic: https://pubmatic.com/sellers.json
- Google: linked from https://support.google.com/admanager/ (Google's sellers.json is hosted on a Google storage domain; see its help center)

More in [references.md](references.md).
