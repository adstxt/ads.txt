# Common ad system domains and certification IDs

Field 4 of an ads.txt record is the ad system's **certification authority ID**, almost always its **TAG ID** from the [Trustworthy Accountability Group](https://www.tagtoday.net/).

The values below were collected from live ads.txt files of major publishers (nytimes.com, theguardian.com, bbc.com, forbes.com, espn.com, businessinsider.com, bloomberg.com) in December 2026, and appear consistently across them. PubMatic's ID is also confirmed in its own sellers.json.

**Always copy lines from your partner's instructions.** Account IDs (field 2) are unique to you; this table only helps you recognize and sanity-check field 1 and field 4.

| Ad system | Field 1 (domain) | Field 4 (TAG ID) |
|---|---|---|
| Google (AdSense, Ad Manager, AdX, AdMob) | `google.com` | `f08c47fec0942fa0` |
| PubMatic | `pubmatic.com` | `5d62403b186f2ace` |
| OpenX | `openx.com` | `6a698e2ec38604c6` |
| Magnite (Rubicon Project) | `rubiconproject.com` | `0bfd66d529a55807` |
| Index Exchange | `indexexchange.com` | `50b1c356f2c5c8fc` |
| Xandr / Microsoft Invest (AppNexus) | `appnexus.com` | `f5ab79cb980f11d1` |
| TripleLift | `triplelift.com` | `6c33edb13117fd86` |
| Sharethrough | `sharethrough.com` | `d53b998a7bd4ecd2` |
| Triton Digital (audio) | `tritondigital.com` | `19b4454d0b87b58b` |
| The MediaGrid | `themediagrid.com` | `9fac4a4a87c2a44f` |
| Teads | `teads.tv` | `15a9c44f6d26cbe1` |
| Equativ (Smart AdServer) | `smartadserver.com` | `060d053dcf45cbf3` |
| GumGum | `gumgum.com` | `ffdef49475d318a9` |
| Dianomi | `dianomi.com` | `61e7d0a6019f7cfc` |

## Account ID formats you'll see

| Ad system | Field 2 looks like |
|---|---|
| Google AdSense / AdX / AdMob | `pub-` followed by 16 digits (`pub-0000000000000000`) |
| Most SSPs | Numeric ID (`156000`, `540000000`) |
| Some networks | Alphanumeric or hex strings |

## Notes

- Some ad systems omit field 4 for some lines; that's allowed.
- If you see an unfamiliar domain in field 1, check whether `https://<domain>/sellers.json` exists: legitimate ad systems publish one.
- Company names change (Rubicon -> Magnite, AppNexus -> Xandr -> Microsoft, Smart -> Equativ) but the ads.txt domain usually stays the same.

Found an error or have another verified ID? Please open a pull request.
