# Frequently asked questions

### Is ads.txt required?
It's not a law, but in practice yes for any site using programmatic ads. Most major buyers and SSPs won't buy or sell inventory from domains without a valid ads.txt that lists them, and Google warns publishers when it's missing.

### Does ads.txt affect SEO?
No. It's for ad buyers, not search engines. It doesn't affect rankings.

### Can I have more than one ads.txt?
One per domain (root). Subdomains can have their own if the root file declares them with `SUBDOMAIN=`.

### Where does the file go on WordPress?
In the site root, the same folder as `wp-config.php`, so it's served at `https://example.com/ads.txt`. Or use an ads.txt plugin. See [wordpress.md](../examples/server-config/wordpress.md).

### My site is on a subfolder (`example.com/blog`). Where does ads.txt go?
At `example.com/ads.txt`. The root of the domain, not the subfolder.

### My ad network says "ads.txt not found" but I can open it.
Common causes: it was recently added and not recrawled yet; it's only on `www.` or only on the bare domain; a CDN/WAF blocks crawlers; the server returns `text/html`; there are too many redirects.

### What's the difference between DIRECT and RESELLER?
`DIRECT`: you control the account. `RESELLER`: you authorized someone else who controls the account to sell your inventory. Use the value your partner gives you.

### What's the certification ID (4th field)?
The ad system's TAG ID. It's optional but recommended. It identifies the ad system, not you, so it's the same for every publisher using that system. See [ad-systems-and-certification-ids.md](ad-systems-and-certification-ids.md).

### My ads.txt has thousands of lines. Is that a problem?
Not technically, but huge files often contain stale or unnecessary resellers. Buyers increasingly prefer shorter, cleaner supply paths. Review it and remove what you don't use.

### Do I need ads.txt if I only sell direct deals?
Not strictly, but it's good practice to publish one (even the "no authorized sellers" placeholder) so spoofers can't sell fake inventory claiming to be your site.

### How long until changes take effect?
Usually from a few hours to a few days, depending on each crawler's schedule.

### What are OWNERDOMAIN and MANAGERDOMAIN?
ads.txt 1.1 variables that tell buyers which company owns the site and which company (if any) manages its sales. They should match the `domain` values your partners list in their sellers.json.

### What's the difference between ads.txt and app-ads.txt?
Same format. ads.txt goes on the website whose pages show ads. app-ads.txt goes on the developer website listed in the app store and covers apps. See [app-ads-txt.md](app-ads-txt.md).

### What's sellers.json and do I need one?
Publishers don't. It's published by ad systems (SSPs, exchanges, networks). See [sellers-json.md](sellers-json.md).

### Is ads.txt case-sensitive?
The filename must be lowercase `ads.txt`. Inside, `DIRECT`/`RESELLER` and variable names are case-insensitive; domains are compared case-insensitively. Account IDs should be copied exactly.

### Can I use a redirect?
Yes. Redirects within the same root domain are fine; only one redirect to a different root domain is allowed. Managed ads.txt services commonly rely on this.
