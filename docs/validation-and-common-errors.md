# Validation checklist and common errors

## Checklist

### Hosting

- [ ] File is at `https://<domain>/ads.txt` (or `/app-ads.txt` for apps), at the root
- [ ] Returns HTTP `200`
- [ ] `Content-Type: text/plain`
- [ ] Works on both `example.com` and `www.example.com` (or one redirects to the other)
- [ ] At most one redirect to another root domain
- [ ] Not blocked by login, consent banner, geo-blocking, WAF or bot protection
- [ ] Not cached as an HTML error page by a CDN

### Content

- [ ] Every record has at least 3 comma-separated fields
- [ ] Field 1 is a bare domain (`pubmatic.com`, not `https://www.pubmatic.com/`)
- [ ] Field 2 matches the account ID your partner gave you, exactly
- [ ] Field 3 is `DIRECT` or `RESELLER`
- [ ] Field 4, if present, is the correct certification ID for that ad system
- [ ] Variables use `NAME=value`
- [ ] `OWNERDOMAIN` set and consistent with partners' sellers.json
- [ ] No HTML, quotes, smart quotes or other unexpected characters
- [ ] Saved as UTF-8 without BOM
- [ ] No duplicate lines; no lines for old partners

## Common errors

| Symptom / line | Problem | Fix |
|---|---|---|
| `https://www.google.com, pub-0000000000000000, DIRECT` | URL instead of a domain in field 1 | `google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0` |
| `google.com pub-0000000000000000 DIRECT` | Missing commas | Separate fields with commas |
| `google.com; pub-0000000000000000; DIRECT` | Semicolons instead of commas (a `;` starts an extension) | Use commas |
| `google.com, ca-pub-0000000000000000, DIRECT` | AdSense `ca-` prefix included | Use `pub-0000000000000000` |
| `google.com, pub-0000000000000000, DIRCT` | Typo in relationship | `DIRECT` or `RESELLER` |
| `google.com, pub-0000000000000000` | Missing relationship | Add `DIRECT` or `RESELLER` |
| `“google.com”, ...` | Smart quotes pasted from a word processor | Use a plain-text editor; no quotes |
| Page shows `<html>` | Server returns an HTML page (e.g. SPA fallback, 404 page with 200 status) | Serve the static file before the app router |
| `Content-Type: text/html` | Wrong MIME type | Configure the server; see [server-config](../examples/server-config/) |
| `403` for crawlers | Bot protection / WAF | Allow `/ads.txt` for all user agents |
| File only at `www.` and bare domain returns 404 | Host mismatch | Serve on both or redirect |
| File at `/ads/ads.txt` | Not at the root | Move to `/ads.txt` |
| Partner dashboard says "not found" after update | Not recrawled yet | Wait; recrawls can take from hours to days |
| `RESELLER` changed to `DIRECT` | Wrong relationship misrepresents the supply path | Copy the partner's line exactly |

See an annotated file of mistakes: [examples/ads.txt/common-mistakes.txt](../examples/ads.txt/common-mistakes.txt).

## Quick shell checks

```bash
D=example.com

# Headers and redirect chain
curl -sIL "https://$D/ads.txt"

# Lines that don't look like a valid record, variable, comment or blank line
curl -sL "https://$D/ads.txt" | tr -d '\r' | grep -nvE \
  '^\s*$|^\s*#|^\s*[A-Za-z]+\s*=|^\s*[a-z0-9.-]+\.[a-z]{2,}\s*,\s*[^,]+\s*,\s*(DIRECT|RESELLER)\b' -i

# Duplicate records
curl -sL "https://$D/ads.txt" | tr -d '\r' | sed 's/#.*//' | tr 'A-Z' 'a-z' | tr -d ' \t' | grep , | sort | uniq -d

# Count records per ad system
curl -sL "https://$D/ads.txt" | tr -d '\r' | sed 's/#.*//' | grep , | cut -d, -f1 | tr -d ' ' | tr 'A-Z' 'a-z' | sort | uniq -c | sort -rn
```

## Online validators

See the tools section in [references.md](references.md).
