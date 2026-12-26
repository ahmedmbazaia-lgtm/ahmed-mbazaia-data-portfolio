# Ahmed Mbazaia — Data Portfolio

A collection of five interactive, data-themed web projects built with HTML5, CSS3 and vanilla JavaScript.

## Projects

1. **CSV Cleaning Studio** (`csv-cleaning-studio/`) — import CSV data, inspect missing values and duplicates, apply cleaning steps, and export a cleaned CSV.
2. **Sales Insights Dashboard** (`sales-insights-dashboard/`) — explore illustrative sales records with category, region and month filters, KPI cards, and revenue comparisons.
3. **SQL Query Lab** (`sql-query-lab/`) — practice a documented subset of SQL against sample `customers`, `orders` and `products` tables.
4. **Customer Segmentation Workbench** (`customer-segmentation-workbench/`) — summarize customer recency, frequency and monetary value, inspect segments, and export the summary.
5. **ETL Pipeline Simulator** (`etl-pipeline-simulator/`) — simulate extract, transform and load steps on intentionally messy sample transaction data.

## Technologies and structure

- Semantic HTML5
- CSS3 with Flexbox, Grid and responsive media queries
- Vanilla JavaScript (no frameworks or JavaScript libraries)
- Each project has its own `index.html`, `css/style.css` and `js/script.js`
- The root `index.html` is the portfolio landing page

## Run locally

Open the root `index.html` in a modern browser. No build step or package installation is required. For best results, serve the folder with a local static server.

## GitHub Pages

This public repository is ready for GitHub Pages. In the repository, open **Settings → Pages** and choose:

- **Source:** Deploy from a branch
- **Branch:** `main`
- **Folder:** `/ (root)`

Save the settings. After GitHub finishes publishing, the site will be available at:

https://ahmedmbazaia-lgtm.github.io/ahmed-mbazaia-data-portfolio/

Check the home page and each project link after deployment.

## Notes

- All included datasets are synthetic and illustrative; they are not real customer or company records.
- CSV processing and downloads happen locally in your browser.
- The ETL project is a local simulation. It does not connect to AWS, S3, Glue, Athena or any external service.
- The SQL Query Lab implements a limited educational query subset in JavaScript. It is not a production SQL database.
- Review and be ready to explain the code before submitting it as individual coursework.
