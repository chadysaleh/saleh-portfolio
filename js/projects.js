// ------------------------------------------------------------------
// WORK — edit this file to change the Projects column.
//   title       — name of the project
//   description — short summary
// ------------------------------------------------------------------

const projects = [
  {
    title: "Eurocomp Garage",
    // A bulleted list instead of a paragraph. An item can be plain text, or { name, folder, gallery }
    // to get a Screenshots link (same format as Medad below). Customer names, phones and VINs are blurred in the images.
    items: [
      { name: "Eurocomp Tools",
        tagline: "An AI-powered operations platform for Eurocomp Garage",
        summary: "Eurocomp Garage is a European performance and collision shop that runs on Shopmonkey. Daily work was spread across supplier websites, spreadsheets, phone logs and manual data entry. I designed and built Eurocomp Tools, one web platform that brings the shop's workflows together. It connects to live shop data through a custom integration I built on Cloudflare. (Sensitive info redacted.)",
        sections: [
          { heading: "What it does", list: [
            "Vehicle Intake: checks a repair order and fills in intake details for each car.",
            "Follow-ups: a Kanban board of open repair orders that combines Shopmonkey messages with call and text history from the shop's phone system. Customers who need a follow-up are flagged automatically.",
            "Stage Packages: adds Stage 1, 2 and 3 performance packages (tunes, ECU unlocks, bolt-ons) to repair orders in a few clicks.",
            "Parts Search: searches a part number across 13+ parts suppliers at once.",
            "Parts Counter and Autofill: turns dealer invoices and insurance collision estimates into priced part and labor lines on a repair order, which removes hours of manual entry.",
            "Inventory: syncs fluids, oil filters and back-shelf stock from Shopmonkey and flags low stock.",
            "Billing: reviews repair-order totals and card-processing fees before checkout.",
            "Service Intervals: a retention call list that finds customers due for an oil service. It estimates current mileage from past visits and applies shorter intervals for tuned BMWs on pump gas or E85.",
            "Built-in documentation, dark mode, and a one-click Redact mode that blurs customer details for screen sharing.",
          ] },
          { heading: "How it's built", list: [
            "A single-page web app with a custom design system, built as a Claude artifact with a shared database and live connector calls.",
            "A custom MCP server on Cloudflare Workers that gives the platform and Claude access to Shopmonkey through 13 tools.",
            "A Claude skill that reads supplier invoices and insurance estimates and posts the line items to Shopmonkey.",
            "Tested with automated browser tests, and changes ship continuously from feedback on the shop floor.",
          ] },
          { heading: "Impact", text: "Cut manual data entry by 90%. The shop's parts, intake, billing and customer-retention work now happens in one place instead of across supplier sites, spreadsheets and phone logs. One part number checks 13+ suppliers at once, invoices and estimates become repair-order lines without retyping, and the service manager gets a ready call list of customers to bring back in." },
        ],
        folder: "images/eurocomp/", gallery: [
        { name: "Cars and customers", shots: [
          ["01-vehicle-intake.png", "Vehicle intake from photos"],
          ["02-follow-ups.png", "Follow-up board for customers not contacted"],
          ["03-stage-packages.png", "Stage package quotes built from past jobs"],
        ] },
        { name: "Parts", shots: [
          ["04-parts-search.png", "One part number searched across suppliers"],
          ["05-parts-counter.png", "Job parts list with past repairs"],
          ["06-autofill.png", "Repair order autofill from invoices and estimates"],
        ] },
        { name: "Inventory", shots: [
          ["07-inventory-fluids.png", "Fluid stock with low-stock alerts"],
          ["08-inventory-oil-filters.png", "Oil filter stock"],
          ["09-inventory-all-parts.png", "Every part, searchable and filterable"],
          ["10-inventory-back-shelf.png", "Back-shelf inventory with add by photo"],
        ] },
        { name: "Checkout and retention", shots: [
          ["11-billing.png", "Card fee added to a repair order"],
          ["12-service-intervals.png", "Oil-service customers coming due"],
        ] },
        { name: "Documentation", shots: [
          ["13-documentation.png", "Built-in documentation"],
        ] },
      ] },
      { name: "Eurocomp Garage Executive Dashboard",
        tagline: "A live executive dashboard that turns the shop's data into a single view of sales, profit, technician performance and forecasts.",
        summary: "Designed and built a live business-intelligence dashboard for Eurocomp Garage. A read-only pipeline syncs repair orders, payments and timesheets from Shopmonkey every week. It shows where revenue comes from, which jobs and technicians drive profit, where money leaks, and what the next 12 months are likely to bring. Sales figures match Shopmonkey's own reports to the cent. (Sensitive info redacted.)",
        sections: [
          { heading: "The problem", text: "The owner had years of data in Shopmonkey but no clear answers. Was the shop growing? Which techs were profitable after pay? Which jobs carried the month? What would next year look like? Shopmonkey's reports were scattered and hard to compare across months and years." },
          { heading: "What I built", list: [
            "Data pipeline: a read-only Extract → Clean → Normalize → Aggregate sync from the Shopmonkey API into a Cloudflare Worker and D1 database. It runs every Monday at 8 AM, with a manual \"Sync now\" button. It never writes back to Shopmonkey and stores no customer contact details.",
            "15-page executive dashboard: Overview, Pipeline, Repair orders, Team, Money, Sales mix, Year vs year, Forecast, Customers and more. It covers four years of history (2023–2026), with dark and light themes and a mobile layout.",
            "Tech pay and profit view: the owner enters each technician's pay, privately, and sees billed hours, labor sales and labor gross profit per tech, counting only the months each tech worked.",
            "Forecast engine: a full-year projection of net sales and paid repair orders, built on exponential smoothing of revenue per business day. It has likely ranges that widen further out, a backtest table comparing five forecasting methods, an owner-set growth target, and a live view of the month in progress.",
            "Data integrity: every month of 2026 was reconciled against Shopmonkey's order summary. Each gap was traced to a specific unpaid or disputed invoice.",
            "Owner tools: a one-click Owner report PDF, a RO lookup with line-item detail, flags for negative margins, heavy discounts and unclocked labor, and a \"Hide numbers\" mode for sharing screenshots safely.",
            "Quality process: parallel AI test agents checked every release, recomputing all forecast math independently and stress-testing the layout across 9 screen widths and 4 themes.",
          ] },
          { heading: "Impact", text: "The owner can see in seconds how the shop is doing against last year, who and what drives profit, where money is slipping, and what to expect next." },
          { heading: "Tech", text: "Shopmonkey REST API, Cloudflare Workers + D1 (SQL), JavaScript/HTML/CSS, Python build pipeline, exponential-smoothing forecasting with backtesting, jsPDF, Playwright automated testing, built with Claude (AI-assisted development)." },
        ],
        folder: "images/eurocomp-dashboard/",
        preview: ["01-overview.png", "05-sales-mix.png", "06-year-vs-year.png"], // small look-only teasers beside Screenshots
        gallery: [
          { name: "Operations", shots: [
            ["01-overview.png", "How the business is doing and what needs attention"],
            ["02-pipeline.png", "Quotes, open repair orders and turnaround"],
            ["03-repair-orders.png", "Every paid repair order in the period"],
          ] },
          { name: "Financials", shots: [
            ["04-money.png", "Cash collected, payment timing and open balances"],
            ["05-sales-mix.png", "What the shop sells and which work earns the most"],
            ["06-year-vs-year.png", "This year against last year"],
          ] },
          { name: "Customers and data", shots: [
            ["07-customers.png", "Repeat customers and who stopped coming"],
            ["08-about-the-data.png", "Live sync status and data checks"],
          ] },
        ],
      },
      { name: "Eurocomp Garage OS",
        tagline: "A custom shop management system",
        summary: "Reverse engineered the workflows, pricing math and data model of Shopmonkey, a commercial automotive shop platform, and rebuilt a lean, faster version made to fit how our garage actually works. I mapped how Shopmonkey handles repair orders, estimates, labor rates, parts markup, taxes, card fees and payments. Then I rebuilt it as our own web app, which now runs the shop floor. (Sensitive info redacted.)",
        sections: [
          { heading: "Proving the numbers", text: "Shopmonkey's data comes in through a nightly sync that only reads, never writes. The new system works out every invoice total itself and flags any order where its numbers don't match Shopmonkey's, so I could prove the rebuilt pricing logic was correct against real shop data." },
          { heading: "What it does", list: [
            "Workflow board: every car in the shop moves through stages from estimate to paid, with assigned technicians and how long each car has sat in each stage",
            "Repair orders and estimates: services, parts, labor, fees, discounts, authorization tracking, payments, printable invoices and receipts",
            "Customers and vehicles: full history and spending for each customer, plus duplicate detection and merging",
            "Inventory: stock levels, low-stock alerts, cost and margin, and each part's usage history",
            "Reports and dashboard: sales, technician hours, parts margin, unpaid invoices and sales-tax reporting",
            "Global search (Ctrl+K): finds orders, customers, VINs, plates and part numbers from anywhere",
            "Staff accountability: a \"who's working\" sign-in on shared PCs, with every change recorded under the person who made it",
            "Two-PC safety: stops two people from overwriting each other's edits on the same order",
            "Redact mode: one click swaps customer and staff names for aliases and blurs phone numbers, VINs, plates and dollar amounts, so the screen can be shown safely in demos",
            "Dark mode, keyboard shortcuts and shop branding",
          ] },
          { heading: "Tech", text: "Cloudflare Workers, Cloudflare D1 (SQLite), Hono, Preact, esbuild and the Shopmonkey REST API. Money is stored in whole cents so totals never drift from rounding. It has automated tests on the pricing logic and backs up the database before every update." },
          { heading: "My role", text: "I worked out what the shop needed, reverse engineered how Shopmonkey's workflows and pricing behave, and directed the build in 13 feature rounds. I used AI-assisted development (Claude) to design, build and ship it." },
        ],
        folder: "images/garage-os/",
        preview: ["01-workflow-board.png", "02-repair-order.png", "06-inventory.png"], // small look-only teasers beside Screenshots
        gallery: [
          { name: "Shop floor", shots: [
            ["01-workflow-board.png", "Workflow board: every estimate and repair order by stage"],
            ["02-repair-order.png", "Repair order with services, parts and labor lines"],
            ["03-dashboard.png", "Dashboard: sync status, unpaid invoices and low stock"],
          ] },
          { name: "Records", shots: [
            ["04-orders-list.png", "All orders, filterable by status, date and technician"],
            ["05-customer.png", "Customer page with vehicles and full service history"],
            ["06-inventory.png", "Inventory with stock alerts and missing-cost checks"],
            ["07-inventory-part-history.png", "Part detail with stock moves and the orders that used it"],
          ] },
          { name: "Tools", shots: [
            ["08-reports-sales.png", "Sales, tax, technician and parts-margin reports"],
            ["09-global-search.png", "One search across orders, vehicles and parts"],
            ["10-settings-pricing.png", "Settings, including parts markup by cost range"],
          ] },
        ],
      },
      { name: "DIPA Job Pricer",
        tagline: "A quote and job-tracking app for a dry ice blasting shop",
        summary: "A single-page web app that builds a dry ice blasting quote from the job type and the shop's own costs. It then tracks the job through to the money. I built it with Claude for Dry Ice Pro Auto, an auto-detailing shop in Arizona. (Sensitive info redacted.)",
        folder: "images/dipa/",
        preview: ["dark-01-quote-customer-view.png", "dark-07-forecast-demo.png", "dark-08-benchmarks.png"], // small look-only teasers beside Screenshots
        gallery: [
          { name: "Quote", shots: [
            ["dark-01-quote-customer-view.png", "Quote builder with the customer view of the quote"],
            ["dark-02-quote-owner-view.png", "Owner view: margin, market check and where the cost goes"],
            ["dark-10-customer-presentation.png", "Full-screen quote to show the customer on the spot"],
          ] },
          { name: "Estimates and jobs", shots: [
            ["dark-03-estimates.png", "Saved estimates with margin and approval status"],
            ["dark-04-estimates-approved.png", "Approved estimates ready to become jobs"],
            ["dark-05-job-log-list.png", "Active jobs with time and dry ice used against the quote"],
            ["dark-06-job-log-detail.png", "Job log: timers, dry ice used and crew costs for a job"],
          ] },
          { name: "Forecast and benchmarks", shots: [
            ["dark-07-forecast-demo.png", "Forecast against the yearly revenue goal (demo data)"],
            ["dark-08-benchmarks.png", "Every job type at the shop's rates next to market ranges"],
          ] },
          { name: "Settings", shots: [
            ["dark-09-settings.png", "Every rate in the quote can be edited"],
          ] },
          { name: "Mobile", shots: [
            ["mobile-01-quote.png", "Quote builder on a phone"],
            ["mobile-02-quote-sheet.png", "Quote sheet with line items and actions"],
            ["mobile-03-forecast.png", "Forecast on a phone"],
            ["mobile-04-benchmarks.png", "Benchmarks on a phone"],
          ] },
        ],
        sections: [
          { heading: "The problem", text: "Dry ice blasting jobs are hard to price. The cost depends on blast hours, pounds of ice, labor, overhead, equipment wear, travel and the condition of the part. DIPA Job Pricer turns those inputs into a quote in seconds. It shows the owner the margin, and shows the customer a clean quote with a range and a deposit." },
          { heading: "Beyond the quote", text: "The same app tracks estimates through approval, then logs each job's time, ice used and real cost. It also forecasts revenue against yearly goals and compares the shop's prices to published market rates." },
          { heading: "What I built", list: [
            "Quote builder: preset job types (undercarriage, engine bay, wheel wells, fire and smoke, mold, industrial and more). It has adjustable condition multipliers, add-ons, mobile and travel pricing, a minimum job charge and rounding. Sales tax is on by default at 8.1%, with a deposit line.",
            "Owner and customer views: the owner sees the cost breakdown, margin and a market check (\"in market range\" or \"above market\"). The customer sees only the line items and the total. There's also a full-screen presentation mode for showing a quote on the spot.",
            "Estimates and job log: saved estimates can be approved and turned into jobs. Each job has timers, ice usage and cost tracking.",
            "Forecast: progress toward a yearly revenue goal. A demo mode fills in sample jobs, including projected jobs after today, and draws a cash-by-day chart.",
            "Benchmarks: a sortable table of every job type at the shop's own rates. It shows price, margin and profit per hour next to published market ranges. It also estimates what the business could be worth at the owner's target.",
            "Settings: every rate in the quote (ice, labor, overhead, equipment, mileage, tax, margin targets) can be edited.",
            "Printed quote: a branded one-page PDF with a quote number, services table, total, terms and signature lines. It can be saved as a PDF from the app.",
            "Design: a design-token system with matching light and dark themes. It works on phone and desktop, and uses one icon set.",
          ] },
        ],
      },
    ],
  },
  {
    title: "Imagen Dental",
    even: true,
    items: [
      { name: "RCM Pricing Anomaly Platform",
        summary: "A 3-agent Snowflake Cortex pipeline over 1.6M+ billing records across 100+ practices that detects procedure pricing anomalies at the city, state and region level, so revenue cycle teams can maximize revenue for each practice.",
        folder: "images/imagen/",
        docs: [
          { name: "Research poster", file: "images/imagen/research-poster.pdf" },
          { name: "Final project report", file: "images/imagen/final-project-report.pdf" },
        ],
        preview: ["01-top-opportunities.png", "02-monthly-trends.png", "03-state-and-payer.png"], // small look-only teasers beside Screenshots
        gallery: [
          { name: "Revenue opportunity", shots: [
            ["01-top-opportunities.png", "Top revenue opportunities by practice, procedure and payer"],
            ["02-monthly-trends.png", "Revenue opportunity by month"],
            ["03-state-and-payer.png", "Revenue opportunity by state and by payer"],
          ] },
        ],
      },
    ],
  },
  {
    title: "Medad Holding",
    even: true, // cards stay the same width and each drops down on its own
    // Two projects, shown as cards in a pop-up board (same format as Eurocomp Garage above).
    // Each can have a summary, a Screenshots gallery (files in images/<folder>/ with thumbs/) and a Live demo link.
    items: [
      { name: "C-Suite Decision-Support Platform",
        summary: "An AI decision-support platform that gives the C-suite and its stakeholders one trusted place to turn financial documents, regulatory libraries and market data into cited, auditable insight. It covers document Q&A, credit risk analysis, UAE compliance search, market analytics and an automated daily C-suite briefing. Built on Streamlit, Qdrant, BGE embeddings and open-weight LLMs.",
        folder: "images/medad/",
        preview: ["01-document-summary.png", "03-credit-analysis.png", "09-analytics-overview.png"], // small look-only teasers beside Screenshots
      gallery: [
        { name: "Document intelligence", shots: [
          ["01-document-summary.png", "Executive summary of a sample bank statement"],
          ["02-document-cited-qa.png", "Questions answered with cited passages"],
        ] },
        { name: "Credit analysis", shots: [
          ["03-credit-analysis.png", "Credit health score and debt-to-income"],
          ["04-credit-score-breakdown.png", "Why the score is what it is"],
          ["05-credit-loan-comparison.png", "Loan terms compared side by side"],
        ] },
        { name: "Compliance and knowledge", shots: [
          ["06-compliance-policy-assistant.png", "Policy assistant with cited answers"],
          ["07-compliance-policy-search.png", "Search across regulatory passages"],
          ["08-compliance-regulatory-brief.png", "A regulatory document turned into a brief"],
        ] },
        { name: "Market analytics", shots: [
          ["09-analytics-overview.png", "Dubai residential sales at a glance"],
          ["10-analytics-trend-dashboard.png", "Trend dashboard with market regimes"],
          ["11-analytics-market-regimes.png", "Market phases from boom to correction"],
          ["12-analytics-area-segmentation.png", "Areas grouped into market tiers"],
        ] },
        { name: "Workflow and stack", shots: [
          ["13-workflow-daily-briefing.png", "Automated daily C-suite briefing"],
          ["14-tech-stack.png", "How the platform is built"],
        ] },
      ],
      },
      { name: "ACE Analytics Control Center",
        summary: "Built and deployed a live building-health dashboard in Python/Streamlit that tracks air quality, occupancy and outdoor dust across 13 rooms. It shows facility teams which rooms need attention before occupants feel it, and it triggers automated alerts and work orders so problems get fixed faster than with manual checks.",
        demo: "https://medad-ace.streamlit.app/",
        folder: "images/ace/",
        preview: ["01-overview.png", "02-floor-plan.png", "03-documentation.png"],
        gallery: [
          { name: "Building overview", shots: [
            ["01-overview.png", "Building vitals and live telemetry"],
          ] },
          { name: "Floor plan and zones", shots: [
            ["02-floor-plan.png", "13 rooms on a live floor plan"],
          ] },
          { name: "Documentation", shots: [
            ["03-documentation.png", "Built-in guide to tabs, sensors and automation rules"],
          ] },
        ],
      },
    ],
  },
  {
    title: "Cleveland Clinic",
    even: true,
    items: [
      { name: "Post-operative Sepsis Risk Platform",
        summary: "A post-operative sepsis risk platform that reads clinical documents with an LLM (Cerebras cloud or on-device Ollama), verifies every extracted finding against its source quote, and scores risk with deterministic NEWS2, SIRS, qSOFA and Sepsis-3 rules; 12/12 risk levels correct on a graded evaluation set.",
        demo: "https://postop-sepsis-risk.streamlit.app",
        folder: "images/sepsis/",
        preview: ["02-online-result.png", "03-online-graph.png", "05-local-result.png"], // small look-only teasers beside Screenshots
        gallery: [
          { name: "Online AI (Cerebras)", shots: [
            ["01-online-processing.png", "Reading the clinical document with the online model"],
            ["02-online-result.png", "Extracted findings and risk assessment"],
            ["03-online-graph.png", "Sepsis risk over time"],
          ] },
          { name: "Local AI (Ollama)", shots: [
            ["04-local-processing.png", "The same analysis running on-device"],
            ["05-local-result.png", "Local model result"],
          ] },
        ],
      },
    ],
  },
];
