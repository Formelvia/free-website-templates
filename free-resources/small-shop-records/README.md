# Small shop order, bookkeeping and invoice practice

[Download four fictional order-line records](sample.csv). Keep each order-line ID unique. An order can contain multiple items, so do not deduplicate by order number alone.

## Review orders and cash collected

There are four order lines totaling $180. Three lines are marked fulfilled; one is pending. The Paid column contains $60, $40, $0 and $30, totaling $130. Estimated unpaid balance is $50 across the four lines. With column E amount and F paid, use `=E2-F2` in H2 and fill down. Per-order reporting should combine valid lines using their order IDs.

Treat receipts and invoice payments as cash collection, not automatically recognized revenue. Do not use this exercise for statutory tax reporting. Refunds, taxes, discounts and chargebacks require separate records.

## Review stock and an invoice

Start with 10 units on hand, receive 4, fulfill 12: two units remain. Treat confirmed incoming or reserved inventory consistently. [See the existing stock reorder exercise](../../business-operations/).

For an invoice of $1,000, record payments of $500 and $200 against the same invoice; $300 remains. Use a real due date and verify payment references. Avoid counting a partial payment as a new invoice.

## End-of-day checklist

- Reconcile cash and invoices against actual records.
- Check pending orders and inventory changes before promising shipping.
- Review costs and seller fees separately from billing. [Practice product pricing](../../pricing-practice/).
- Save a dated copy before removing or editing records.

## Optional templates

- [Small Business Order Tracker](https://www.etsy.com/listing/4646657257?utm_source=github&utm_medium=organic_resource&utm_campaign=shop_records_practice&utm_content=workbook)
- [Inventory Tracker](https://www.etsy.com/listing/4646657029?utm_source=github&utm_medium=organic_resource&utm_campaign=shop_records_practice&utm_content=workbook)
- [Small Business Bookkeeping Spreadsheet](https://www.etsy.com/listing/4646656601?utm_source=github&utm_medium=organic_resource&utm_campaign=shop_records_practice&utm_content=workbook)
- [Invoice Payment Tracker](https://www.etsy.com/listing/4646648618?utm_source=github&utm_medium=organic_resource&utm_campaign=shop_records_practice&utm_content=workbook)
- [Product Pricing Calculator](https://www.etsy.com/listing/4646648436?utm_source=github&utm_medium=organic_resource&utm_campaign=shop_records_practice&utm_content=workbook)
- [Small Business Excel Bundle](https://www.etsy.com/listing/4646651166?utm_source=github&utm_medium=organic_resource&utm_campaign=shop_records_practice&utm_content=workbook)
- [Business Suite Cloud](https://formelvia.gumroad.com/l/formelvia-business-suite-cloud?utm_source=github&utm_medium=organic_resource&utm_campaign=shop_records_practice&utm_content=product) and its [sample workspace](https://formelvia-suite.netlify.app/professional/business-suite?utm_source=github&utm_medium=organic_resource&utm_campaign=shop_records_practice&utm_content=demo). The separate early-release cloud service does not include statutory tax invoicing, payment processing or bank connections.

All records are fictional. The sample CSV contains data, not a live workbook. Open it in a spreadsheet, save a working copy and add the formulas yourself. The paid products are optional and separate from this free exercise; check current details, license and compatibility on the listing. No purchase is required.
