# Small business sales order and returns workflow

A shop or wholesaler needs an order trail that explains what was sold, what left the shelf and what happened afterward.

## A three-step daily sales workflow

1. Confirm the item identifier, quantity, agreed unit price, order date and customer reference. Check the physical quantity before promising delivery.
2. Keep fulfillment and stock movements aligned. Do not deduct an unfulfilled order twice; distinguish reservations from dispatch.
3. Link returns to original orders. Record the quantity, reason, condition, actual refund (if any), and whether the item can go back into sellable stock.

| Example order | Units sold | Unit price | Gross sale | Returned units | Net sales before other adjustments |
|---|---:|---:|---:|---:|---:|
| SO-001 | 4 | $25 | $100 | 1 | $75 |
| SO-002 | 3 | $18 | $54 | 0 | $54 |

The first example assumes a full $25 reversal for one returned unit, no shipping, tax, discounts or separate charges. A reversal and a cash refund are not always the same transaction; record the actual payment separately.

## End-of-day checks

- [ ] Match fulfilled order lines to their stock movements.
- [ ] Confirm which orders are unpaid, partially paid or fully paid.
- [ ] Reconcile returned units and actual refund records.
- [ ] Document exceptions and assign a follow-up date.

For stock planning, see our [inventory reorder worksheet](README.md).

## Explore a related workflow in Formelvia Business Suite

The separate Formelvia Business Suite Cloud early-release interactive demo presents fictional records and a browser-based operations workspace. Read the guide independently; no purchase is required. The examples above are not import files, guarantees of automated behavior, or a substitute for checking the actual live features and plan.

- [Business Suite overview](https://formelvia-suite.netlify.app/business-suite/?utm_source=github&utm_medium=organic_resource&utm_campaign=sales_orders_returns)
- [Explore the interactive demo](https://formelvia-suite.netlify.app/professional/business-suite?utm_source=github&utm_medium=organic_resource&utm_campaign=sales_orders_returns)
- [All free business operations resources](README.md)

Business Suite does not provide bank integrations, payment processing or statutory tax invoicing. Its hosted access is separate from these free resources.
