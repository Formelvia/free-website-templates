# Savings goals, sinking funds, envelopes and shared expenses

[Download three fictional savings goals](sample.csv). Fill in the remaining amount and planned monthly transfer for each goal. This is an arithmetic exercise, not a recommendation about how much someone should save.

## 1. Calculate a deadline-based contribution

Use `=MAX(0,B2-C2)` in E2 for the remaining amount and `=IF(D2>0,ROUNDUP(E2/D2,2),"Check date")` in F2 for a monthly contribution. Copy down.

| Goal | Target | Already saved | Months left | Monthly contribution |
| --- | ---: | ---: | ---: | ---: |
| Annual bill | $600 | $150 | 6 | $75 |
| Trip | $480 | $120 | 4 | $90 |
| Repair | $300 | $60 | 8 | $30 |

The combined plan starts at $195 per month if every target runs simultaneously. Once a goal is reached, reassess rather than assigning amounts automatically.

## 2. Try a 52-week exercise

A fictional goal of $1,040 divided over 52 weeks is $20 per week. Use 52 rows and an actual-deposit column; a missed week should leave an honest shortfall, not be recorded as paid. Compare cumulative actual contributions against cumulative planned contributions. A rising-deposit plan and a flat plan are different schedules; compare totals before choosing.

## 3. Practice envelopes and a shared bill

Start with a fictional $100 grocery envelope and two expenses of $25 and $34. The remaining allocation is $41. Record transfers between envelopes so the overall total does not change.

Two roommates split a $100 bill equally. One pays the full amount. The other owes $50. If the split is 60/40, the other owes $40 or $60 depending on the assigned share. Confirm who paid and who owes each share rather than using a fixed assumption.

## Optional templates

- [Savings Goal Tracker](https://www.etsy.com/listing/4646649504?utm_source=github&utm_medium=organic_resource&utm_campaign=savings_practice&utm_content=workbook)
- [Sinking Funds Tracker](https://www.etsy.com/listing/4646648998?utm_source=github&utm_medium=organic_resource&utm_campaign=savings_practice&utm_content=workbook)
- [52 Week Savings Challenge](https://www.etsy.com/listing/4646628759?utm_source=github&utm_medium=organic_resource&utm_campaign=savings_practice&utm_content=workbook)
- [Cash Envelope Budget Spreadsheet](https://www.etsy.com/listing/4646652134?utm_source=github&utm_medium=organic_resource&utm_campaign=savings_practice&utm_content=workbook)
- [Shared Expense Tracker for Two](https://www.etsy.com/listing/4646652370?utm_source=github&utm_medium=organic_resource&utm_campaign=savings_practice&utm_content=workbook)

[Try the existing free 52-week calculator](https://formelvia-suite.netlify.app/guides/52-week-savings-calculator/?utm_source=github&utm_medium=organic_resource&utm_campaign=savings_practice&utm_content=calculator).

All records are fictional. The sample CSV contains data, not a live workbook. Open it in a spreadsheet, save a working copy and add the formulas yourself. The paid products are optional and separate from this free exercise; check current details, license and compatibility on the listing. No purchase is required.
