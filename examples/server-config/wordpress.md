# WordPress

## Option 1: Upload the file

1. Create `ads.txt` on your computer with a plain-text editor (not Word).
2. Upload it with your host's file manager, SFTP or FTP to the WordPress root: the folder that contains `wp-config.php` (often `public_html/`).
3. Open `https://yourdomain.com/ads.txt` to check.

## Option 2: Use a plugin

Popular plugins manage ads.txt and app-ads.txt from the WordPress admin, e.g. "Ads.txt Manager". Many ad-network plugins (e.g. Site Kit for AdSense, or your monetization partner's plugin) can also manage it for you.

Use **one** method: a physical file in the root usually takes precedence over a plugin's virtual file, which causes confusion.

## WordPress Multisite

- Subdomain installs: each site needs its own file. Use a plugin that supports multisite, or declare `SUBDOMAIN=` in the main site's file.
- Subdirectory installs (`example.com/site2`): there is only one root, so only one ads.txt.

## Troubleshooting

- Getting the homepage or a 404 page instead of the file: a caching or security plugin is intercepting the request. Exclude `/ads.txt` from caching and firewall rules.
- Old content after an update: purge the page cache and CDN cache.
