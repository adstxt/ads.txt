# app-ads.txt

**app-ads.txt** applies ads.txt to mobile apps and connected-TV (CTV) apps. It was released by IAB Tech Lab in 2019.

## Why it is different from ads.txt

Apps don't have a domain where a file can be placed. Instead, the app store listing points to the **developer's website**, and the file lives there.

```
App store listing                 Developer website                         Buyer
-----------------                 -----------------                         -----
"Developer website:               https://developer.example/app-ads.txt     reads the store listing,
 https://developer.example"       google.com, pub-..., DIRECT, f08c47...    finds the developer website,
                                                                            crawls app-ads.txt
```

## Steps for app developers

1. **Set the developer website** in every app store listing (Google Play, Apple App Store, Amazon Appstore, Roku, Samsung, LG, etc.). Use the same root domain for every app.
2. **Collect lines** from every ad network and mediation partner you use (AdMob, AppLovin, Unity Ads, ironSource, Meta Audience Network, InMobi, Vungle/Liftoff, Mintegral, Pangle, etc.). Each provides its lines in its dashboard or docs.
3. **Publish** them at `https://<developer website root>/app-ads.txt`.
4. **Wait** for crawlers: ad networks typically take from several hours to a few days to pick up changes.
5. **Verify** in your ad network dashboard (AdMob, for example, shows the app-ads.txt status per app).

## Rules

- Same line format, variables and comment rules as [ads.txt](ads-txt-spec.md).
- The file must be at the **root** of the domain listed in the store, e.g. `https://developer.example/app-ads.txt`, not `https://developer.example/games/app-ads.txt`.
- If the store lists `https://www.developer.example/games`, crawlers look at `https://www.developer.example/app-ads.txt` and/or `https://developer.example/app-ads.txt`.
- One file covers **all** of a developer's apps on that website.
- Return `200`, `text/plain`, no HTML.

## Example

See [examples/app-ads.txt/app-ads.txt](../examples/app-ads.txt/app-ads.txt).

```
# app-ads.txt for developer.example
OWNERDOMAIN=developer.example
CONTACT=ads@developer.example

# Google AdMob
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0

# Other mediation partners: paste exact lines from each partner
```

## CTV notes

- CTV apps also use app-ads.txt, discovered through the CTV platform's store listing.
- When a channel shares ad slots with the device platform (e.g. a split of ad minutes), each side can reference the other with `INVENTORYPARTNERDOMAIN=` so buyers can verify the platform's sellers too.
- The bid request should identify the app with its store ID (`app.bundle`) and store URL (`app.storeurl`) so buyers can find the listing.

## Common app-ads.txt errors

| Error | Fix |
|---|---|
| "app-ads.txt not found" in the ad network dashboard | Check the developer website in the store listing exactly matches the domain where the file is hosted. |
| File is under a subfolder | Move it to the domain root. |
| Store listing has no developer website | Add one. Without it, buyers can't find the file. |
| Missing mediation partners | Every network in your mediation stack needs its lines in the file. |
| Changes not visible yet | Wait for recrawl; some networks recrawl only every 24 hours or more. |
