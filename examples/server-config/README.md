# Server configuration

Snippets to serve `ads.txt` (and `app-ads.txt`) correctly: from the domain root, with status `200` and `Content-Type: text/plain`.

| Platform | File |
|---|---|
| nginx | [nginx.conf](nginx.conf) |
| Apache | [apache.htaccess](apache.htaccess) |
| IIS | [web.config](web.config) |
| Node.js / Express | [express.js](express.js) |
| Next.js | [nextjs.md](nextjs.md) |
| WordPress | [wordpress.md](wordpress.md) |
| Cloudflare | [cloudflare.md](cloudflare.md) |

After deploying, verify:

```bash
curl -sIL https://example.com/ads.txt
```

You want `HTTP/2 200` (or `HTTP/1.1 200 OK`) and `content-type: text/plain`.
