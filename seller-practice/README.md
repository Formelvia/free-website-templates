# Marketplace fees and duplicate CSV rows

Two free exercises for online sellers. All numbers are fictional. Use a spreadsheet or the offline examples below. No sign-up, customer records or file uploads are required.

**Try the exercises in your browser**

[Compare fees and refunds](https://formelvia-tools.plusmrx-5234.workers.dev/seller-analytics?utm_source=github&utm_medium=organic_resource&utm_campaign=equal_sales) · [Check duplicate orders](https://formelvia-tools.plusmrx-5234.workers.dev/data-studio?utm_source=github&utm_medium=organic_resource&utm_campaign=duplicate_check)

**To run an interactive example offline**, open the HTML file on GitHub, choose Download raw file and open it in a browser. Each example is self-contained. Only the optional links to videos, demos and licenses need internet access.

## 1. Where did the extra $50 go?

[Watch the 20-second example](https://youtube.com/shorts/Y0K_Rt49nE0) · [Sales CSV](shop-sales.csv) · [Offline calculator](shop-comparison.html)

In [shop-sales.csv](shop-sales.csv), the Product column labels the two fictional shops. Both sell in USD. Ad spend has already been allocated to the order rows, so count it only once. The Cost column is zero for this exercise.

1. Enter **Remaining** in K1. In K2 enter `=F2-G2-H2-I2-J2` and copy it down through K5.
2. Add K2 and K3 for Shop A, then K4 and K5 for Shop B. Compare the two totals before opening the answer.
3. Change Shop B’s total ad spend to $50. How much of the difference remains?

<details>
<summary>Check your calculation</summary>

| Shop | Sales | Fees | Ads | Refunds | Remaining |
| --- | ---: | ---: | ---: | ---: | ---: |
| A | $240 | $24 | $50 | $16 | $150 |
| B | $240 | $24 | $10 | $6 | $200 |

The $50 gap consists of $40 less in ads and $10 less in refunds. If Shop B spends $50 on ads, it has $160 left. Its advantage drops to $10. Real profit also depends on product costs, shipping and other expenses.

</details>

[Explore Seller Analytics with sample data](https://formelvia-labs.netlify.app/seller.html?utm_source=github&utm_medium=organic_resource&utm_campaign=video_practice) · [See the license and current price](https://formelvia.gumroad.com/l/btlfs?utm_source=github&utm_medium=organic_resource&utm_campaign=video_practice)

## 2. Which $35 row should you remove?

[Watch the 20-second example](https://youtube.com/shorts/GKBoSKGZY7A) · [Orders CSV](orders.csv) · [Offline duplicate exercise](order-review.html)

1. Open [orders.csv](orders.csv). Treat the order and line IDs as text so leading zeros survive. Each row represents one order line.
2. The source ledger confirms A101 and B202 have one line each. Check both identifiers and the amount before removing a repeated row from a copy.
3. Open [multiple-lines.csv](multiple-lines.csv). This time A101 has two valid lines. What would happen if you kept only the first row per order?

<details>
<summary>Check your cleanup</summary>

The first file has one confirmed repeat. The total goes from $105 to $70. Compare your result with [orders-verified.csv](orders-verified.csv).

The second file has three valid rows worth $105. Deduplicating by order alone would discard line 02 and understate sales by $35. With real records, investigate conflicting values before you change anything.

</details>

[Try Data Studio with sample data](https://formelvia-labs.netlify.app/data.html?utm_source=github&utm_medium=organic_resource&utm_campaign=video_practice) · [See the license and current price](https://formelvia.gumroad.com/l/zvrrcc?utm_source=github&utm_medium=organic_resource&utm_campaign=video_practice)

The free exercises work independently of the two licensed products. The hosted demos use fictional data. Importing your own CSV files requires a product-specific license.
