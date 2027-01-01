# Free product pricing worksheet: costs, seller fees and target contribution margin

Use this independent pricing exercise to compare three fictional handmade products before building a larger product catalog. It is a spreadsheet practice resource, not financial advice or a marketplace fee schedule.

[View or download the sample CSV](sample-product-pricing.csv). Open the file in Excel or another spreadsheet app, using comma-separated fields and a decimal point. Save a working copy as a spreadsheet if you add formulas; the CSV contains static calculated example values, not live formulas.

## 1. Understand the inputs

Enter one sellable product per row. Costs include product cost, packaging and any shipping you pay yourself. Variable fee rate is a decimal (0.10 means 10%) and the fixed fee is in USD per unit sold. The simplified model assumes the percentage fee applies to the sale price alone. Actual marketplaces may assess fees on shipping, taxes or other amounts and charge additional fees.

## 2. Rebuild the calculations

Use these formulas in Excel with the sample file's header order. Copy them down from row 2.

| Column | Purpose | Excel formula |
| --- | --- | --- |
| J | Estimated total seller fee | `=H2*F2+G2` |
| K | Estimated contribution after listed costs | `=H2-C2-D2-E2-J2` |
| L | Contribution margin | `=IF(H2>0,K2/H2,"")` |
| M | Minimum price for the chosen target margin | `=IF(1-F2-I2>0,ROUNDUP((C2+D2+E2+G2)/(1-F2-I2),2),"Not feasible")` |

Format L as a percentage. If your spreadsheet uses semicolons as formula argument separators, use those instead of commas. Enter positive unit prices, nonnegative costs and rates between 0 and 1. The target is not mathematically feasible when the variable fee rate plus the target margin is 100% or more in this model.

## 3. Check your answers

| Fictional product | Current price | Listed contribution | Contribution margin | Minimum price for a 25% target |
| --- | ---: | ---: | ---: | ---: |
| Ceramic mug | $19.00 | $4.55 | 23.95% | $19.31 |
| Woven pouch | $15.00 | $4.10 | 27.33% | $14.45 |
| Gift set | $30.00 | $4.60 | 15.33% | $34.84 |

The gift set leaves the most dollars per unit in this particular example, but its margin percentage is the lowest. A higher price is not automatically realistic or desirable: actual demand, taxes, refunds, discounts, overhead, advertising and other expenses affect the decision. Contribution here is not net profit.

## 4. Try the shipping sensitivity exercise

Increase the mug's seller-paid shipping from $3 to $4 while leaving all other inputs unchanged. Its estimated contribution falls from $4.55 to $3.55 and its margin becomes about 18.68%. The simplified target price rises from $19.31 to $20.85. Compare several scenarios without changing your actual store prices.

## 5. When you need more rows

The free worksheet is enough for practicing the calculations. For a larger catalog:

- [Try the free product pricing calculator](https://formelvia-suite.netlify.app/guides/product-pricing-calculator/?utm_source=github&utm_medium=organic_resource&utm_campaign=pricing_practice&utm_content=calculator).
- [View Formelvia's optional desktop Excel Product Pricing Calculator on Etsy](https://www.etsy.com/listing/4646648436/product-pricing-calculator-excel?utm_source=github&utm_medium=organic_resource&utm_campaign=pricing_practice&utm_content=workbook) for its current price, included files, compatibility and license.

The paid workbook supports manual entry of product costs, fees, markup and margin. It is separate from this free sample; no purchase or account is required to use this worksheet. Verify your own fee schedule before using estimates in a business decision.
