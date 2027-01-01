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

  // Video de la portada: pega el enlace de YouTube en "video".
  // Si lo dejas vacío, se muestra el dibujo de puntos.
  video: "",
  videoTitle: "Case study: Meta Ads campaign for a toy store (2 min)",
  videoCover: "images/video-cover.png",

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
    title: "Meta Ads campaign for a toy store in Malta",
    category: "Marketing",
    date: "2026, freelance project",
    goal: "Bring local customers to the store's website with a small budget.",
    work: "Defined the buyer persona, focused the ads only on Malta and ran the campaign with a budget of €5 a day.",
    result: "1,556 page visits at about €0.08 each and more than 28,000 people reached, with a total spend of €132. Online sales could not be measured because the pixel was not connected, so my main lesson was to set up tracking before launch.",
    tools: ["Meta Ads Manager"],
    image: "",
    code: "",
    demo: "" // aquí va el enlace de tu video cuando lo grabes
  },
  {
    title: "IKEA product catalog analysis: Colombia",
    category: "Data analysis",
    date: "2026, personal project",
    goal: "Understand which categories make up IKEA's catalog in Colombia and how their prices compare.",
    work: "Explored a public Kaggle dataset of 401,046 product records from 46 countries, filtered the 5,181 products listed in Colombia, cleaned the rating fields and compared 21 categories by size, price and customer ratings.",
    result: "Storage is the largest category, with 1,234 products (24% of the catalog). Sofas and armchairs have the highest median price, about COP 1,000,000, compared with COP 130,000 for the catalog as a whole.",
    tools: ["Python", "pandas", "Kaggle"],
    image: "images/ikea-colombia-categories.svg",
    code: "https://www.kaggle.com/code/danielhernandez96/analisis",
    demo: ""
  },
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
    result: "Cut the process from 3 days to 15 minutes.",
    tools: ["Google Sheets", "SQL Server"],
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
