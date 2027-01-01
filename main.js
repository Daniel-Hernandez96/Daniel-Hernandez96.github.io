// Construye la página a partir de data.js. No hace falta editar este archivo.
{
  const $ = id => document.getElementById(id);
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  document.title = `${PROFILE.name} | Portfolio`;
  document.querySelectorAll("[data-nombre]").forEach(e => (e.textContent = PROFILE.name));
  $("titular").textContent = PROFILE.headline;
  $("presentacion").textContent = PROFILE.intro;
  $("sobre-texto").textContent = PROFILE.about;
  $("herramientas").textContent = PROFILE.tools.join(", ");

  const contacto = [
    [PROFILE.email && `mailto:${PROFILE.email}`, PROFILE.email],
    [PROFILE.linkedin, "LinkedIn"],
    [PROFILE.github, "GitHub"],
    [PROFILE.cv, "Download CV"]
  ].filter(([url]) => url);
  $("enlaces").innerHTML = contacto.length
    ? contacto.map(([url, texto]) => `<a href="${esc(url)}">${esc(texto)}</a>`).join("")
    : "Add your email and links in data.js.";

  // Ilustración de portada: puntos dispersos que siguen una tendencia
  const azar = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  const curva = x => 350 - 270 / (1 + Math.exp(-(x - 290) / 75));
  let puntos = "", trazo = "";
  for (let i = 0; i < 74; i++) {
    const x = 34 + i * 6.7;
    const y = Math.min(382, Math.max(24, curva(x) + (azar(i + 1) - 0.5) * 150));
    puntos += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(4 + azar(i + 90) * 7).toFixed(1)}"/>`;
  }
  for (let x = 24; x <= 536; x += 8) trazo += `${trazo ? "L" : "M"}${x} ${curva(x).toFixed(1)}`;
  $("dibujo").innerHTML =
    `<path d="M12 8V404H552" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
     <g fill="#8fd0d2" fill-opacity=".6">${puntos}</g>
     <path d="${trazo}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;

  // Dibujo para los proyectos que aún no tienen imagen
  const relleno = p => {
    const barras = [0, 1, 2, 3, 4, 5].map(i => {
      const h = 35 + azar(p.title.length * 7 + i) * 105;
      return `<rect x="${44 + i * 40}" y="${170 - h}" width="28" height="${h}"/>`;
    }).join("");
    return `<svg viewBox="0 0 320 200" aria-hidden="true"><g fill="#0b5d63" fill-opacity=".75">${barras}</g><path d="M30 170H290" stroke="#0b5d63" stroke-width="2"/></svg>`;
  };

  const tarjeta = p => `<article>
    ${p.image ? `<img src="${esc(p.image)}" alt="Preview of ${esc(p.title)}" loading="lazy">` : relleno(p)}
    <div>
      <p class="dato">${[p.category, p.date, p.sample && "sample project"].filter(Boolean).map(esc).join(", ")}</p>
      <h3>${esc(p.title)}</h3>
      ${p.question ? `<p><strong>Question:</strong> ${esc(p.question)}</p>` : ""}
      ${p.result ? `<p><strong>Result:</strong> ${esc(p.result)}</p>` : ""}
      ${p.tools?.length ? `<p><strong>Tools:</strong> ${esc(p.tools.join(", "))}</p>` : ""}
      <div class="links">
        ${p.demo ? `<a href="${esc(p.demo)}">View project</a>` : ""}
        ${p.code ? `<a href="${esc(p.code)}">View code</a>` : ""}
      </div>
    </div></article>`;

  const categorias = ["All", ...new Set(PROJECTS.map(p => p.category).filter(Boolean))];
  const mostrar = actual => {
    for (const b of $("filtros").children) b.setAttribute("aria-pressed", b.textContent === actual);
    $("lista").innerHTML = PROJECTS.filter(p => actual === "All" || p.category === actual).map(tarjeta).join("");
  };
  for (const c of categorias) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = c;
    b.onclick = () => mostrar(c);
    $("filtros").append(b);
  }
  mostrar("All");
}
