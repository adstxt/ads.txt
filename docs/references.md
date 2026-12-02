# References

## Official specifications (IAB Tech Lab)

| Resource | Link |
|---|---|
| ads.txt (spec, versions, FAQ) | https://iabtechlab.com/ads-txt/ |
| sellers.json | https://iabtechlab.com/sellers-json/ |
| buyers.json and DemandChain | https://iabtechlab.com/buyers-json/ |
| OpenRTB SupplyChain object | https://github.com/InteractiveAdvertisingBureau/openrtb/blob/main/supplychainobject.md |
| OpenRTB 2.x | https://github.com/InteractiveAdvertisingBureau/openrtb2.x |
| IAB Tech Lab standards on GitHub | https://github.com/InteractiveAdvertisingBureau |

The app-ads.txt specification is published on the ads.txt page above.

## Platform guides

| Platform | Link |
|---|---|
| Google AdSense: ads.txt guide | https://support.google.com/adsense/answer/7532444 |
| Google Ad Manager: ads.txt | https://support.google.com/admanager/answer/7441288 |
| Google AdMob: app-ads.txt | https://support.google.com/admob/answer/9363762 |
| Prebid (header bidding, schain module) | https://docs.prebid.org/ |

## Industry bodies

| Body | Link |
|---|---|
| IAB Tech Lab | https://iabtechlab.com/ |
| Trustworthy Accountability Group (TAG) | https://www.tagtoday.net/ |
| Wikipedia: ads.txt | https://en.wikipedia.org/wiki/Ads.txt |

## Tools

| Tool | Link | What it does |
|---|---|---|
| adstxt.guru | https://adstxt.guru/ | Validator, crawler and ads.txt / sellers.json lookups |
| Your SSP / ad network dashboards | n/a | Show whether their lines are found on your domain |
| `curl` | n/a | See the checks in [validation-and-common-errors.md](validation-and-common-errors.md) |

## Real-world ads.txt files

Good examples of large, well-maintained files. They show grouping with comments, OWNERDOMAIN / MANAGERDOMAIN / CONTACT / INVENTORYPARTNERDOMAIN usage and certification IDs.

| Site | File | Notable |
|---|---|---|
| The New York Times | https://www.nytimes.com/ads.txt | `OWNERDOMAIN`, many SSPs |
| The Guardian | https://www.theguardian.com/ads.txt | `OWNERDOMAIN`, regional `MANAGERDOMAIN`, inline comments |
| BBC | https://www.bbc.com/ads.txt | `OWNERDOMAIN`, `CONTACT`, comments per line |
| Forbes | https://www.forbes.com/ads.txt | `MANAGERDOMAIN` with country code |
| ESPN | https://www.espn.com/ads.txt | `OWNERDOMAIN` of a parent company, `INVENTORYPARTNERDOMAIN` |
| Bloomberg | https://www.bloomberg.com/ads.txt | Large publisher file |
| Business Insider | https://www.businessinsider.com/ads.txt | Large publisher file |

## Real-world app-ads.txt files

| Developer | File |
|---|---|
| Roblox | https://www.roblox.com/app-ads.txt |

## Real-world sellers.json files

| Ad system | File |
|---|---|
| PubMatic | https://pubmatic.com/sellers.json |

The real-world files above were checked in December 2026. Large sites change their files often.
