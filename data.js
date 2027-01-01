// ============================================================
//  ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR
//  Cambia los textos entre comillas. No borres las comas.
//  Si un dato no aplica, déjalo vacío: ""
// ============================================================

const PROFILE = {
  name: "Your name",
  headline: "Data analysis and marketing for better decisions",
  intro:
    "A collection of my projects: the question I set out to answer, how I worked with the data and what I found.",
  about:
    "Write two or three sentences about yourself: your background, the kind of problems you enjoy solving and what you are looking for now.",
  tools: ["Excel", "SQL", "Python", "Power BI", "Google Analytics"],

  // Contacto (esto será público en internet)
  email: "",
  linkedin: "",
  github: "",
  cv: "" // por ejemplo "cv.pdf", si subes el archivo junto a esta página
};

// Para agregar un proyecto: copia un bloque completo { ... },
// pégalo arriba del todo y cambia los textos.
// "sample: true" muestra el aviso de ejemplo. Bórralo en tus proyectos reales.
const PROJECTS = [
  {
    sample: true,
    title: "Regional sales analysis",
    category: "Data analysis",
    date: "2026",
    question: "Which regions and products explain the change in sales over the last year?",
    result: "Summarize your main finding here in one sentence, with its figure.",
    tools: ["SQL", "Power BI"],
    image: "", // por ejemplo "images/sales.png"
    code: "",  // enlace al repositorio
    demo: ""   // enlace al tablero, informe o presentación
  },
  {
    sample: true,
    title: "Digital campaign performance",
    category: "Marketing",
    date: "2026",
    question: "Which channels bring in customers at the lowest cost, and where should budget move?",
    result: "Describe here what you recommended and what changed because of it.",
    tools: ["Google Analytics", "Excel"],
    image: "",
    code: "",
    demo: ""
  },
  {
    sample: true,
    title: "Customer segmentation",
    category: "Data analysis",
    date: "2026",
    question: "Which customer groups emerge from purchase frequency and value?",
    result: "Describe here the groups you found and how to approach each one.",
    tools: ["Python", "pandas"],
    image: "",
    code: "",
    demo: ""
  }
];
