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
    description: "Photo-based vehicle intake with Claude Vision, search across 11 parts distributors and repair order autofill through an MCP server.",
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
