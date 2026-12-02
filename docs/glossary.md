# Glossary

| Term | Meaning |
|---|---|
| **ads.txt** | Authorized Digital Sellers. A text file on a website listing who may sell its ad inventory. |
| **app-ads.txt** | The same idea for mobile and CTV apps, hosted on the developer's website. |
| **sellers.json** | A JSON file published by an ad system listing the businesses behind its seller accounts. |
| **buyers.json** | A JSON file published by a buying platform listing the businesses behind its buyer seats. |
| **schain / SupplyChain object** | OpenRTB object listing every seller that handled a bid request. |
| **DemandChain object** | OpenRTB object listing every buyer that handled a bid response (the demand-side counterpart of schain). |
| **IAB Tech Lab** | The industry body that publishes ads.txt, sellers.json, OpenRTB and related standards. |
| **TAG / TAG ID** | Trustworthy Accountability Group, an anti-fraud certification body. Its IDs are used as the certification authority ID (field 4). |
| **Ad system** | A company that runs an advertising platform: SSP, exchange, ad network. Identified by its domain in field 1. |
| **SSP** | Supply-side platform. Sells publisher inventory in auctions. |
| **DSP** | Demand-side platform. Buys inventory for advertisers. |
| **Ad exchange** | A marketplace that connects SSPs and DSPs. |
| **Header bidding** | A technique (e.g. Prebid.js) where multiple SSPs bid on inventory before the ad server makes a decision. |
| **Mediation** | In apps, an SDK layer that calls several ad networks to fill an ad slot. |
| **OpenRTB** | The IAB Tech Lab protocol for real-time bidding requests and responses. |
| **DIRECT** | ads.txt relationship: the publisher controls the seller account. |
| **RESELLER** | ads.txt relationship: a third party controls the account and is authorized to sell. |
| **PUBLISHER / INTERMEDIARY / BOTH** | sellers.json `seller_type` values. |
| **OWNERDOMAIN** | ads.txt 1.1 variable: the business domain of the site owner. |
| **MANAGERDOMAIN** | ads.txt 1.1 variable: the business domain of the company that manages sales for the site. |
| **SUBDOMAIN** | ads.txt variable: points crawlers to a subdomain's own ads.txt. |
| **INVENTORYPARTNERDOMAIN** | ads.txt variable: points to a partner who shares inventory (common in CTV). |
| **Domain spoofing** | Misrepresenting low-value inventory as coming from a premium domain. |
| **Supply path optimization (SPO)** | Buyers choosing the shortest, most transparent paths to inventory, using ads.txt, sellers.json and schain data. |
| **CTV** | Connected TV: streaming apps on smart TVs and devices. |
