# Debt balances and net worth: a sample tracking worksheet

[Download the fictional balance snapshot](sample.csv). List assets and liabilities on the same date and in one currency. Separate the current balance from the original loan amount. The following is bookkeeping arithmetic, not investment or debt repayment advice.

## Snapshot

Assets: cash $1,200 and equipment $800. Liabilities: loan $700 and card balance $200. Assets total $2,000, liabilities $900, estimated net worth $1,100.

For a worksheet where column A is Type and C is Balance, use `=SUMIF(A2:A5,"Asset",C2:C5)-SUMIF(A2:A5,"Liability",C2:C5)`. Do not count a loan's credit limit as an asset or subtract a payment twice.

## Record one payment

Suppose a statement shows $100 paid, with $80 principal and $20 interest. The loan balance falls from $700 to $620, not $600. If cash funded the payment, its balance falls by $100 too. All else equal, net worth declines from $1,100 to $1,080 because $20 was interest. Verify the principal and interest split against the actual statement. Fees, compounding terms and payment timing vary.

For future snapshots, do not overwrite historical balances. Keep date, account or category and balance as separate fields. Use your statements rather than assuming future interest.

## Optional templates

- [Debt Repayment Tracker for Excel](https://www.etsy.com/listing/4646627533?utm_source=github&utm_medium=organic_resource&utm_campaign=debt_balance_practice&utm_content=workbook) and [Gumroad edition](https://formelvia.gumroad.com/l/debt-payoff-tracker-excel?utm_source=github&utm_medium=organic_resource&utm_campaign=debt_balance_practice&utm_content=product)
- [Net Worth Calculator for Excel](https://www.etsy.com/listing/4646649190?utm_source=github&utm_medium=organic_resource&utm_campaign=debt_balance_practice&utm_content=workbook)

All records are fictional. The sample CSV contains data, not a live workbook. Open it in a spreadsheet, save a working copy and add the formulas yourself. The paid products are optional and separate from this free exercise; check current details, license and compatibility on the listing. No purchase is required.
