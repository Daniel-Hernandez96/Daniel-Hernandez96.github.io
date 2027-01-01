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

  // Video de la portada: muestra la miniatura y carga YouTube solo al pulsarla
  const idVideo = (String(PROFILE.video ?? "").match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/) || [])[1];
  if (idVideo) {
    const figura = document.createElement("figure");
    figura.className = "video";
    figura.innerHTML = `<button type="button" aria-label="Play video: ${esc(PROFILE.videoTitle)}">
        <img src="${esc(PROFILE.videoCover)}" alt="">
        <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="40" fill="#0b5d63"/><path d="M31 23v34l28-17z" fill="#fff"/></svg>
      </button>
      <figcaption>${esc(PROFILE.videoTitle)}</figcaption>`;
    figura.querySelector("button").onclick = e => {
      const marco = document.createElement("iframe");
      marco.src = `https://www.youtube-nocookie.com/embed/${idVideo}?autoplay=1&rel=0`;
      marco.title = PROFILE.videoTitle;
      marco.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      marco.referrerPolicy = "strict-origin-when-cross-origin";
      marco.allowFullscreen = true;
      e.currentTarget.replaceWith(marco);
      marco.focus();
    };
    $("dibujo").replaceWith(figura);
  }
  const tarjeta = p => `<article>
    <div>
      <p class="dato">${[p.category, p.date].filter(Boolean).map(esc).join(", ")}</p>
      <h3>${esc(p.title)}</h3>
      ${p.image ? `<img src="${esc(p.image)}" alt="Preview of ${esc(p.title)}" loading="lazy">` : ""}
    </div>
    <div>
      ${p.goal ? `<p><strong>Goal:</strong> ${esc(p.goal)}</p>` : ""}
      ${p.work ? `<p><strong>What I did:</strong> ${esc(p.work)}</p>` : ""}
      ${p.result ? `<p><strong>Result:</strong> ${esc(p.result)}</p>` : ""}
      ${p.tools?.length ? `<p><strong>Tools:</strong> ${esc(p.tools.join(", "))}</p>` : ""}
      ${p.demo || p.code ? `<div class="links">
        ${p.demo ? `<a href="${esc(p.demo)}">View project</a>` : ""}
        ${p.code ? `<a href="${esc(p.code)}">View code</a>` : ""}
      </div>` : ""}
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
