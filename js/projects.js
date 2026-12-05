// ------------------------------------------------------------------
// WORK — edit this file to change the Projects column.
//   title       — name of the project
//   description — short summary
// ------------------------------------------------------------------

const projects = [
  {
    title: "Imagen Dental",
    description: "A 3-agent Snowflake Cortex pipeline over 1.6M+ billing records across 100+ practices, with a Streamlit dashboard for revenue cycle teams.",
  },
  {
    title: "Eurocomp Garage",
    // A bulleted list instead of a paragraph. An item can be plain text, or { name, folder, gallery }
    // to get a Screenshots link (same format as Medad below). Customer names, phones and VINs are blurred in the images.
    items: [
      { name: "Eurocomp Tools", folder: "images/eurocomp/", gallery: [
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
      "Eurocomp Analytics Dashboard",
      "Eurocomp Garage OS",
    ],
  },
  {
    title: "Cleveland Clinic",
    description: "A retrieval platform using Haystack 2.0 and Gemini 2.0 Flash, grounded in SIRS/qSOFA frameworks.",
  },
  {
    title: "Medad Holding",
    description: "An AI decision-support platform that gives a CIO and their stakeholders one trusted place to turn financial documents, regulatory libraries and market data into cited, auditable insight. It covers document Q&A, credit risk analysis, UAE compliance search, market analytics and an automated daily CIO briefing. Built on Streamlit, Qdrant, BGE embeddings and open-weight LLMs.",
    // Optional second project under the same company: a paragraph, then its live demo.
    // A project with `extra` shows as a dropdown: description + Screenshots, then extra + Live demo.
    extra: "ACE Analytics Control Center: Built and deployed a live building-health dashboard in Python/Streamlit that tracks air quality, occupancy and outdoor dust across 13 rooms. It shows facility teams which rooms need attention before occupants feel it, and it triggers automated alerts and work orders so problems get fixed faster than with manual checks.",
    // Optional live app, shown as "Live demo" next to Screenshots.
    demo: "https://medad-ace.streamlit.app/",
    // Optional screenshots: files live in images/<folder>/ with a smaller copy in thumbs/.
    folder: "images/medad/",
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
        ["13-workflow-daily-briefing.png", "Automated daily CIO briefing"],
        ["14-tech-stack.png", "How the platform is built"],
      ] },
    ],
  },
];
