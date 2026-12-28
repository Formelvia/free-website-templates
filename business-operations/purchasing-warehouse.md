# Purchase order and warehouse stock control checklist

A practical stock-control method for small teams that buy from suppliers and keep goods in more than one location.

## Track purchasing in one place

Maintain supplier contact details, a purchase reference, product SKU, ordered quantity, expected receipt date, actual received quantity and unit cost. Review shortages, damaged items and price differences rather than silently replacing the expected quantity.

| Purchase | Ordered | Received | Difference | Next action |
|---|---:|---:|---:|---|
| PO-001 | 40 | 38 | -2 | Confirm supplier balance |
| PO-002 | 25 | 25 | 0 | Close receiving review |

## Keep warehouse transfers traceable

Example: central stock 50, secondary stock 10. Transfer 8 units from central to secondary: central becomes 42, secondary becomes 18. Total stays 60. The transfer changes location, not total stock. Use matching references and confirm receipt; damaged and lost units require a separate documented adjustment.

- [ ] Review expected incoming products against physical receipts.
- [ ] Use consistent SKU and units.
- [ ] Keep transfers separate from purchases and sales.
- [ ] Reconcile location totals against overall inventory.
- [ ] Check supplier balances and outstanding discrepancies.

Use our [reorder-point guide](README.md) to estimate when stock needs review; a purchase is a human decision constrained by supplier terms and available cash.

## Explore a related workflow in Formelvia Business Suite

The separate Formelvia Business Suite Cloud early-release interactive demo presents fictional records and a browser-based operations workspace. Read the guide independently; no purchase is required. The examples above are not import files, guarantees of automated behavior, or a substitute for checking the actual live features and plan.

- [Business Suite overview](https://formelvia-suite.netlify.app/business-suite/?utm_source=github&utm_medium=organic_resource&utm_campaign=purchasing_warehouse)
- [Explore the interactive demo](https://formelvia-suite.netlify.app/professional/business-suite?utm_source=github&utm_medium=organic_resource&utm_campaign=purchasing_warehouse)
- [All free business operations resources](README.md)

Business Suite does not provide bank integrations, payment processing or statutory tax invoicing. Its hosted access is separate from these free resources.
