// ------------------------------------------------------------------
// EXPERIENCE — each entry: role, company, period, and an optional
// list of bullet points.
// Fields not shown on the page yet: logo, type, location.
// Edit freely; the Experience column is generated from this file.
// ------------------------------------------------------------------

const experience = [
  {
    role: "AI Business Associate (AI Product & Operations)",
    company: "Eurocomp Garage",
    logo: "images/logos/eurocomp.png",
    type: "Full-time",
    period: "Aug 2026 - Present · 4 mos",
    location: "Tempe, Arizona, United States · On-site",
    bullets: [
      "AI Vehicle Intake: Built a 3-photo mobile check-in tool using Claude Vision to scan VINs and odometers with built-in check-digit validation, character-confusion correction (8/B, 5/S), and an offline IndexedDB queue for spotty shop Wi-Fi.",
      "Supplier Parts Aggregator: Created a multi-supplier search tool that queries 11 parts distributors simultaneously from a single sanitized part number.",
      "Parts Counter & AI Kits: Indexed 6,250 service lines into a searchable database that ranks frequently used parts by job type and uses Claude to generate complete repair kits with OE numbers and aftermarket alternates.",
      "Performance Stage Quoting: Structured an internal archive of past Stage 1–3 ECU tunes and hardware builds by engine to standardize customer quotes.",
      "RO Autofill via Cloudflare MCP: Built a remote Model Context Protocol (MCP) server on Cloudflare to parse dealer invoices and insurance collision estimates (CCC ONE, GEICO) directly into Shopmonkey repair orders, streamlining data entry by 90%.",
      "Fluid Inventory & Stock Alerts: Automated inventory classification to track 43 specialized fluid SKUs, adding low-stock visual alerts.",
      "Engineered a centralized web app connecting frontend modules to the Shopmonkey REST API via Python sync jobs; automated reliability testing across mobile and desktop views using Playwright.",
    ],
  },
  {
    role: "AI Product Manager",
    company: "Imagen Dental Partners",
    logo: "images/logos/imagen.png",
    type: "Contract",
    period: "Jan 2026 - May 2026 · 5 mos",
    location: "Scottsdale, Arizona, United States",
    bullets: [
      "Developed a Snowflake Cortex AI 3-agent pipeline analyzing 1.6M+ billing records across 100+ practices to automate anomaly detection, uncovering $17.4M in underpriced revenue opportunities.",
      "Built a Streamlit dashboard providing RCM teams with evidence-backed action lists to replace manual audits and drive contract renegotiations.",
    ],
  },
  {
    role: "AI, Data & Prototype Development Intern",
    company: "Medad Holding LLC",
    logo: "images/logos/medad.png",
    type: "Internship",
    period: "Dec 2025 - Jun 2026 · 7 mos",
    location: "Dubai, United Arab Emirates · Hybrid",
    bullets: [
      "Full-Stack AI Finance Platform: Built a platform utilizing Llama 3/Groq for automated bank statement analysis and credit risk. Integrated quantitative toolsets (DCF, WACC, Sensitivity Analysis) and portfolio management features using Pandas/Yahoo Finance and automation.",
      "Developed 4 end-to-end ventures for the UAE market: Created full-stack business models for ACE Analytics (IoT PropTech), ExpatCred (FinTech), SilverCare (HealthTech), and SettleUAE (Concierge Marketplace). ACE Analytics: Designed a 4-layer IoT stack with a proprietary \"Brain Power Index\" (BPI) to quantify the ROI of air quality on human productivity in commercial spaces.",
    ],
  },
  {
    role: "AI Intern",
    company: "Cleveland Clinic Abu Dhabi",
    logo: "images/logos/cleveland.png",
    type: "Internship",
    period: "Dec 2025 - Apr 2026 · 5 mos",
    location: "Abu Dhabi Emirate, United Arab Emirates · Hybrid",
    bullets: [
      "Developed a HIPAA-compliant post-operative sepsis risk platform that reads medical PDFs with an LLM (Cerebras cloud or on-device Ollama) and verifies every extracted finding against its source quote to prevent hallucinations. The system scores risk with deterministic NEWS2, SIRS, qSOFA and Sepsis-3 rules, giving clinicians accurate, evidence-based diagnostic support; 12/12 risk levels were correct on a graded evaluation set.",
    ],
  },
];
