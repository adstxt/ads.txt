# SupplyChain object (schain)

The **SupplyChain object** is part of OpenRTB. It lists every company that participated in selling an impression, from the publisher to the final seller. It was released by IAB Tech Lab in 2019 alongside sellers.json.

ads.txt authorizes **one** seller per line. schain shows the **whole path**, so a buyer can check every hop against ads.txt and sellers.json.

## Where it lives

- OpenRTB 2.5: `source.ext.schain`
- OpenRTB 2.6 and later: `source.schain`

## Object structure

### SupplyChain

| Field | Type | Required | Description |
|---|---|---|---|
| `complete` | integer | Yes | `1` if the chain contains every node back to the owner of the inventory, `0` otherwise. |
| `nodes` | array | Yes | Ordered list of SupplyChainNode objects, first = closest to the publisher. |
| `ver` | string | Yes | Version, `"1.0"`. |
| `ext` | object | No | Extensions. |

### SupplyChainNode

| Field | Type | Required | Description |
|---|---|---|---|
| `asi` | string | Yes | Canonical domain of the ad system (same as ads.txt field 1 and the sellers.json host). |
| `sid` | string | Yes | Seller ID within that ad system (same as ads.txt field 2 and sellers.json `seller_id`). |
| `hp` | integer | Yes | `1` if this node is involved in the flow of payment. |
| `rid` | string | No | The request ID issued by this node. |
| `name` | string | No | Business name (should match sellers.json; usually omitted when sellers.json is public). |
| `domain` | string | No | Business domain (same note). |
| `ext` | object | No | Extensions. |

## How a buyer validates a chain

For each node:

1. Fetch `https://<asi>/sellers.json` and find `seller_id == sid`.
2. For the **first** node: the publisher's ads.txt should contain `<asi>, <sid>, DIRECT` (seller_type `PUBLISHER`).
3. For later nodes: the publisher's ads.txt should contain `<asi>, <sid>, RESELLER` (seller_type `INTERMEDIARY`), or the node must be otherwise authorized.
4. Prefer chains with `complete: 1` and as few hops as possible.

## Example

```json
{
  "source": {
    "schain": {
      "ver": "1.0",
      "complete": 1,
      "nodes": [
        { "asi": "ssp-one.example", "sid": "12345", "hp": 1, "rid": "req-abc" },
        { "asi": "exchange-two.example", "sid": "98765", "hp": 1, "rid": "req-def" }
      ]
    }
  }
}
```

The matching ads.txt on the publisher's site:

```
ssp-one.example, 12345, DIRECT
exchange-two.example, 98765, RESELLER
```

Full example: [examples/schain/bid-request-schain.json](../examples/schain/bid-request-schain.json).

## Reference

- https://github.com/InteractiveAdvertisingBureau/openrtb/blob/main/supplychainobject.md
