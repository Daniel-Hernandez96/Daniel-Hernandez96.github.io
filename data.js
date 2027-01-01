// ============================================================
//  ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR
//  Cambia los textos entre comillas. No borres las comas.
//  Si un dato no aplica, déjalo vacío: ""
// ============================================================

const PROFILE = {
  name: "Daniel Hernandez",
  headline: "Data analysis, automation and marketing",
  intro:
    "I turn data from multiple sources into dashboards, KPIs and automated workflows that support business decisions.",
  about:
    "I am a freelance data and automation analyst based in Colombia, with 5+ years of experience working with transactional, financial and marketing data. I hold Google Professional Certificates in Business Intelligence and in Digital Marketing & E-commerce, and I am completing a degree in Marketing and Digital Business. I speak Spanish (native) and English (B2), and I am open to remote or hybrid roles.",
  tools: [
    "SQL Server", "PostgreSQL", "Python", "Advanced Excel", "Google Sheets",
    "Power BI", "Looker Studio", "Tableau", "Google Analytics 4", "Google Tag Manager",
    "BigQuery", "n8n", "Make", "Zapier", "Apps Script", "AppSheet", "OpenAI API",
    "Supabase", "Microsoft Dynamics GP", "Zoho CRM"
  ],

  // Contacto (esto será público en internet)
  email: "",
  linkedin: "https://www.linkedin.com/in/daniel-hernandez1996",
  github: "",
  cv: "" // por ejemplo "cv.pdf", si subes el archivo junto a esta página
};

// Para agregar un proyecto: copia un bloque completo { ... },
// pégalo arriba del todo y cambia los textos.
const PROJECTS = [
  {
    title: "Employee turnover dashboard",
    category: "Data analysis",
    date: "Freelance project",
    goal: "Give the team a clear view of employee turnover.",
    work: "Built an interactive dashboard to monitor turnover KPIs.",
    result: "",  // el resultado, si tienes una cifra
    tools: [],   // por ejemplo ["Power BI", "SQL"]
    image: "",   // por ejemplo "images/turnover.png"
    code: "",    // enlace al repositorio
    demo: ""     // enlace al tablero, informe o presentación
  },
  {
    title: "Commission payment automation",
    category: "Automation",
    date: "In-house project",
    goal: "Speed up the processing of commission payments to third parties.",
    work: "Helped automate the payment workflow, replacing manual steps.",
    result: "Shorter payment processing times.",
    tools: ["Google Sheets", "Python"],
    image: "",
    code: "",
    demo: ""
  },
  {
    title: "Ad campaign performance and ROI",
    category: "Marketing",
    date: "Freelance project",
    goal: "Understand the return on paid advertising.",
    work: "Analyze the performance and ROI of Google Ads and Meta Ads campaigns.",
    result: "",
    tools: ["Google Ads", "Meta Ads"],
    image: "",
    code: "",
    demo: ""
  },
  {
    title: "WhatsApp agent for inventory management",
    category: "Automation",
    date: "Freelance project",
    goal: "Simplify inventory management for a German company.",
    work: "Automated inventory management through a WhatsApp agent.",
    result: "",
    tools: [],
    image: "",
    code: "",
    demo: ""
  },
  {
    title: "WhatsApp agent for customer support",
    category: "Automation",
    date: "Freelance project",
    goal: "Automate the first level of customer support.",
    work: "Developed a WhatsApp agent that answers with real-time database information and company manuals.",
    result: "",
    tools: [],
    image: "",
    code: "",
    demo: ""
  }
];
