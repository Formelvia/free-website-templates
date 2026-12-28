# Small business inventory reorder checklist and free CSV worksheet

A practical starting point for a shop, online seller or small wholesale team that wants to reduce stockouts without buying an inventory system first.

## Free guides by business workflow

| Workflow | Free resource |
|---|---|
| Inventory | [Reorder checklist and sample CSV](#1-start-with-a-reliable-item-list) |
| Sales & orders • Returns • Stock movements | [Small business sales order and returns workflow](sales-orders-returns.md) |
| Purchasing • Warehouses • Suppliers | [Purchase order and warehouse stock control checklist](purchasing-warehouse.md) |
| Customers • CRM activity • Sales pipeline • Quotes | [Small business CRM pipeline and customer follow-up guide](crm-pipeline-quotes.md) |
| Projects • Work queue • Calendar • Notifications | [Project delivery and weekly task planning checklist](project-delivery.md) |
| Bookings • Staff & services • Calendar | [Appointment scheduling and service capacity checklist](bookings-staff-services.md) |
| Receivables • Payables • Expenses • Cash ledger | [Small business receivables, payables and cash ledger guide](cash-receivables-payables.md) |
| Reports • Analytics • Margin calculator • Overview | [Small business sales analytics and margin review checklist](operational-reporting.md) |
| Audit • Data center • Team & access • Automation | [Small business workspace setup, permissions and data checklist](workspace-data-access.md) |

All examples are fictional and independent of the paid cloud application. Use the one that matches your operations. No signup is required to read or download the resources.

## 1. Start with a reliable item list

Assign one unique SKU to each sellable variant. Record units on hand, units reserved for customer orders, confirmed incoming units, average daily units sold, supplier lead time in days, and a safety stock buffer. Use the same unit (individual items, packs or cases) throughout each row. Count physical stock weekly, investigate discrepancies, and record returns separately.

[Download or view the sample CSV worksheet](inventory-reorder-example.csv). All three rows are fictional examples. Open it in Excel, LibreOffice or your preferred spreadsheet app. No signup, macros or third-party software integration is required. The example output values are static; replace them with the formulas below for a live worksheet.

## 2. Calculate a simple reorder point

- **Reorder point** = average daily units sold × supplier lead time + safety stock.
- **Inventory position** = on-hand stock − reserved stock + confirmed inbound stock.
- Review a purchase order when inventory position is at or below the reorder point.
- **Suggested order units** = max(0, target stock − inventory position), only when the threshold is reached.

| SKU | Daily units | Lead time | Safety stock | Reorder point | Inventory position | Decision |
|---|---:|---:|---:|---:|---:|---|
| SKU-001 | 4 | 6 | 10 | 34 | 34 | Review reorder |
| SKU-002 | 3 | 8 | 12 | 36 | 67 | Monitor |
| SKU-003 | 2 | 5 | 6 | 16 | 8 | Review reorder |

For the first example, 28 units are on hand, 6 are reserved and 12 are confirmed inbound. Inventory position is 34. The reorder point is also 34. If the target is 68, the estimated order quantity is 34 units.

In the supplied CSV, use these formulas in row 2 (comma-separated Excel/Sheets locale) and fill them down after replacing the sample input values.

| Column | Formula |
|---|---|
| J — reorder point | `=F2*G2+H2` |
| K — inventory position | `=C2-D2+E2` |
| L — status | `=IF(K2<=J2,"Review reorder","Monitor")` |
| M — suggested order units | `=IF(K2<=J2,MAX(0,I2-K2),0)` |

If your spreadsheet uses semicolons as argument separators, replace the commas in the last two formulas. Use nonnegative whole units for physical stock, a realistic safety buffer and a target at least as high as the reorder point. Only count confirmed inbound orders; check arrival dates before assuming they will satisfy near-term demand.

These are planning heuristics, not automatic purchasing decisions. Demand spikes, seasonality, unreliable suppliers, minimum order quantities, cash constraints and perishable items can change the answer. Review records before committing money.

## 3. Run a short daily inventory and sales review

- [ ] Record yesterday's fulfilled sales, stock movements and returns.
- [ ] Confirm that reservations and inbound quantities match real orders.
- [ ] Review low-stock items and supplier delivery estimates.
- [ ] Flag overdue orders or customer follow-ups.
- [ ] Review gross sales and costs, noting missing records before interpreting margin.
- [ ] Assign each follow-up to an owner and a date.

Weekly: count priority SKUs, compare records with physical inventory, clean duplicate customer records, update demand assumptions and make a note of any manual corrections.

## 4. When a spreadsheet stops being enough

A spreadsheet is often suitable for a single operator with a small catalog. Consider a structured browser-based workspace when repeated manual updates or disconnected order, stock, customer and task records make daily work harder.

Formelvia Business Suite Cloud is a separate early-release hosted application. Its interactive demo uses fictional records and demonstrates a workspace for sales, inventory, customer records, projects and operational reports.

- [Explore the Business Suite overview](https://formelvia-suite.netlify.app/business-suite/?utm_source=github&utm_medium=organic_resource&utm_campaign=inventory_reorder_guide).
- [Try the interactive demo before purchasing](https://formelvia-suite.netlify.app/professional/business-suite?utm_source=github&utm_medium=organic_resource&utm_campaign=inventory_reorder_guide).

The worksheet is independent of Business Suite: it is not an import template and the reorder calculations above are not a promise that the hosted application implements these exact formulas. Business Suite does not provide bank integrations, payment processing or statutory tax invoicing. No purchase is required to use this guide or sample CSV.
