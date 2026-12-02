# Overview: what ads.txt is and why it exists

## The problem

In programmatic advertising, a website's ad space is sold through automated auctions. A buyer sees a bid request that claims "this impression is on `premium-news.com`", but historically had no way to check whether the company selling it was actually allowed to.

That gap enabled:

- **Domain spoofing**: fraudsters claim their low-quality or fake traffic comes from a premium site and sell it at premium prices.
- **Unauthorized reselling**: companies resell inventory they were never given permission to sell.
- **Arbitrage**: inventory passes through many hops, each taking a cut, with no way for the buyer to see the path.

## The solution

**ads.txt** ("Authorized Digital Sellers") was released by IAB Tech Lab in **May 2017**. The idea is simple:

> The publisher puts a public text file on its own domain that lists every company authorized to sell its inventory.

Because only the real owner of `premium-news.com` can put a file on `premium-news.com`, the list cannot be faked by a third party. Buyers crawl these files and only bid when the seller in the bid request appears in the publisher's ads.txt.

## How it works end to end

```
 Publisher                        Ad system (SSP/exchange)              Buyer (DSP)
 ---------                        ------------------------              -----------
 hosts example.com/ads.txt  --->  sells inventory with                  crawls example.com/ads.txt
 listing:                         seller ID 12345 in the bid request    receives bid request:
 ssp.com, 12345, DIRECT                                                   site = example.com
                                                                          seller = ssp.com / 12345
                                                                        checks: is "ssp.com, 12345"
                                                                        listed? yes -> bid
                                                                                no  -> skip
```

## Versions and history

| Year | Milestone |
|---|---|
| 2017 | ads.txt 1.0 released. |
| 2019 | **app-ads.txt** extends the idea to mobile and CTV apps. **sellers.json** and the **SupplyChain object** released. |
| 2019 to 2021 | Updates add the `SUBDOMAIN`, `INVENTORYPARTNERDOMAIN` and "no authorized sellers" placeholder conventions. |
| 2022 | **ads.txt 1.1** adds `OWNERDOMAIN` and `MANAGERDOMAIN` to connect ads.txt with sellers.json. |

Always check the current version on the [IAB Tech Lab ads.txt page](https://iabtechlab.com/ads-txt/).

## Who needs what

| You are... | You need |
|---|---|
| A website that shows programmatic ads (AdSense, Ad Manager, header bidding, etc.) | **ads.txt** on your domain |
| A mobile or CTV app that shows programmatic ads (AdMob, AppLovin, Unity, etc.) | **app-ads.txt** on the developer website listed in the app store |
| An SSP, exchange or ad network | A public **sellers.json**, and correct **schain** in bid requests |
| A sales house / network that manages publishers | Ask managed publishers to add your lines; publishers add `MANAGERDOMAIN` |
| A buyer / DSP | Crawl ads.txt, app-ads.txt and sellers.json; validate schain |

## What ads.txt does not do

- It does not stop all fraud: it only checks that the **seller** is authorized. It says nothing about bots, viewability or brand safety.
- It does not affect direct (non-programmatic) deals.
- It is public. Anyone can see which ad partners you work with.
- It is not enforced by browsers: enforcement comes from buyers who decline unauthorized supply.

Next: [the full file format](ads-txt-spec.md).
