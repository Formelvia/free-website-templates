# Marketplace seller analytics: a practical CSV reporting guide

A free guide for digital product sellers who use multiple marketplaces. Start with an export from each seller dashboard rather than guessing profit from gross revenue.

## 1. Prepare transaction-level records
Use a stable line reference, date, product name, channel, currency, gross sale, refund, platform fees, advertising cost and other recorded costs. Check whether amounts are in major currency units, minor units or payout totals. Never combine an order summary with its item-level rows.

## 2. Separate currencies and identify missing values
Keep USD, EUR, GBP and other currencies separate unless a documented exchange-rate method is applied. An unknown fee is not zero. Preserve the distinction from a verified zero.

## 3. Reconcile recorded contribution
A fictional USD example: $100 gross, $5 refund, $10 platform fee, $3 advertising and $2 other recorded cost. Net sales are $95; recorded contribution is $80. This is not audited profit, tax advice or attributed advertising return. Unrecorded expenses can change the result.

## 4. Import checklist
- Keep a private backup of the original file.
- Confirm date and number formats.
- Map the gross and fee columns separately.
- Detect duplicate line references and investigate conflicting values.
- Review totals by channel and product against your source reports.
- Export a backup and reconcile before relying on the results.

## 5. Plan your next improvement
Prioritize products using actual visits, sales, refunds and costs; do not treat checkout opens as purchases. Track advertising spending separately. Choose a reporting window and compare like-for-like currencies and channels.

## Try the workflow with sample data

[Open Formelvia Software Lab](https://formelvia-labs.mer-kaya-adl-0714.chatgpt.site/?utm_source=github&utm_medium=organic_resource&utm_campaign=seller_analytics_guide) and choose Seller Analytics. Select USD, compare gross and net sales, then switch to EUR to view the separate sample record. Use fictional data only. The preview runs locally in your browser. It is not yet a fully validated commercial release or automated marketplace API integration. Meanwhile, explore [Formelvia's existing business software and digital products](https://formelvia-suite.netlify.app/shop/?utm_source=github&utm_medium=organic_resource&utm_campaign=seller_analytics_guide). No purchase is required to use this guide.


### Monthly reconciliation and pricing

The 1.0 release candidate includes monthly reports with a completeness indicator and a CSV export. Compare each month's totals against the original marketplace statements in the same currency. For pricing, enter your item cost, fixed fee, percentage fee and target contribution margin. For instance, a cost of 5, a fixed fee of 0.30, a 10% fee and a 40% target margin give a model price of 10.60. Actual fees and taxes vary, and the calculator uses your assumptions. This is a local software preview, not an automated marketplace connection.

[Explore the other four Formelvia Software Lab previews](https://formelvia-labs.mer-kaya-adl-0714.chatgpt.site/?utm_source=github&utm_medium=organic_resource&utm_campaign=software_lab). No account or purchase is required for the fictional example workflows.

## Free workflow walkthroughs for small businesses

- [Seller Analytics — marketplace CSV reporting](https://formelvia-labs.mer-kaya-adl-0714.chatgpt.site/seller.html?utm_source=github&utm_medium=organic_resource&utm_campaign=lab_csv_reporting): Etsy order exports, Gumroad sales exports and Shopify order exports have different headers. Map each row at the correct order or line-item level; verify monetary units and currency before combining. Shopify exports can repeat order-level totals across line items, so reconcile carefully to avoid double counting.
- [Freelancer Pro — time and project billing](https://formelvia-labs.mer-kaya-adl-0714.chatgpt.site/freelance.html?utm_source=github&utm_medium=organic_resource&utm_campaign=lab_freelance): Try a sample billable project; separate labor from reimbursable expenses.
- [Document Studio — project documents](https://formelvia-labs.mer-kaya-adl-0714.chatgpt.site/document.html?utm_source=github&utm_medium=organic_resource&utm_campaign=lab_documents): Draft a fictional project brief and review placeholders; templates do not constitute legal advice.
- [Data Studio — clean and deduplicate CSV](https://formelvia-labs.mer-kaya-adl-0714.chatgpt.site/data.html?utm_source=github&utm_medium=organic_resource&utm_campaign=lab_data): Choose columns, inspect duplicates and confirm the resulting records before export.
- [Booking Pro — resource scheduling](https://formelvia-labs.mer-kaya-adl-0714.chatgpt.site/booking.html?utm_source=github&utm_medium=organic_resource&utm_campaign=lab_booking): Test overlapping appointments using fictional staff and times. Calendar interoperability is file-based, not live calendar synchronization.

Public demos use fictional examples. Separate Gumroad customer activation is configured, but commercial release remains pending successful authorized purchase acceptance tests. No purchase is required to use the demos or guide.
