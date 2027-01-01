# Freelance billing, client follow-ups and content planning

[Download fictional client work logs](sample.csv). Track actual working time rather than rounding individual sessions without an agreed billing rule.

## Calculate an itemized client summary

Rows 1 and 2 are billable work at $60/hour: 90 minutes plus 30 minutes = two hours and $120. Row 3 is nonbillable internal work. Its recorded duration is 45 minutes, but the invoice total stays $120. In this CSV use `=IF(E2="Yes",C2/60*D2,0)` in F2. Expenses, taxes, approvals and agreed billing rules may affect actual invoices.

## Organize the client pipeline

Assign one fictional prospect ID per client. Track status (new, contacted, proposal sent, confirmed), last interaction and next follow-up. Do not treat an unanswered proposal as revenue. Plan organic content with one audience problem, one helpful example, one relevant destination and a post-specific measurement identifier. Do not post repetitive promotions in communities that prohibit them.

A simple sample: a post records 200 impressions and four link clicks, so clicks/impressions = 2%. Those clicks are not purchases. Separate visits from sales and don't calculate a rate when the denominator is missing.

## Optional templates

- [Freelance Timesheet](https://www.etsy.com/listing/4646651356?utm_source=github&utm_medium=organic_resource&utm_campaign=freelance_pipeline_practice&utm_content=workbook)
- [Client CRM Spreadsheet](https://www.etsy.com/listing/4646651560?utm_source=github&utm_medium=organic_resource&utm_campaign=freelance_pipeline_practice&utm_content=workbook)
- [Social Media Content Calendar](https://www.etsy.com/listing/4646651934?utm_source=github&utm_medium=organic_resource&utm_campaign=freelance_pipeline_practice&utm_content=workbook)
- [Freelancer Pro sample workspace](https://formelvia-labs.netlify.app/freelance.html?utm_source=github&utm_medium=organic_resource&utm_campaign=freelance_pipeline_practice&utm_content=demo) and [Document Studio sample project brief](https://formelvia-labs.netlify.app/document.html?utm_source=github&utm_medium=organic_resource&utm_campaign=freelance_pipeline_practice&utm_content=demo). The separate demos use sample data.

All records are fictional. The sample CSV contains data, not a live workbook. Open it in a spreadsheet, save a working copy and add the formulas yourself. The paid products are optional and separate from this free exercise; check current details, license and compatibility on the listing. No purchase is required.
