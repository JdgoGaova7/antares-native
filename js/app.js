/* ============================================================
   Antares Native — UI compartida (nav, animaciones, landing)
   ============================================================ */
(function () {
  "use strict";

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const COP = (n) =>
    n == null ? "Consultar" : "$" + Number(n).toLocaleString("es-CO");
  window.COP = COP;

  const waLink = (msg) =>
    `https://wa.me/${BRAND.phone}?text=${encodeURIComponent(msg)}`;
  window.waLink = waLink;

  /* ---------- Nav: menú móvil + sombra al hacer scroll ---------- */
  const nav = $(".nav");
  const toggle = $(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
    $$(".nav-links a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("open"))
    );
  }
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Enlace de WhatsApp general ---------- */
  const generalMsg =
    "¡Hola Antares Native! 🌿 Me gustaría conocer más sobre sus productos naturales.";
  $$("[data-wa]").forEach((el) => el.setAttribute("href", waLink(generalMsg)));

  /* ---------- Año del footer ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Reveal al hacer scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- Landing: tarjetas de categorías ---------- */
  const catsGrid = $("#cats-grid");
  if (catsGrid && typeof CATEGORIES !== "undefined") {
    const arrow =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
    catsGrid.innerHTML = CATEGORIES.map(
      (c, i) => `
      <a class="cat-card reveal ${i % 3 ? "d" + (i % 3) : ""}" href="productos.html#cat-${c.id}">
        <img src="${c.img}" alt="${c.name}" loading="lazy">
        <div class="cat-body">
          <h3>${c.name}</h3>
          <p>${c.blurb}</p>
          <span class="go">Ver productos ${arrow}</span>
        </div>
      </a>`
    ).join("");
    $$("#cats-grid .reveal").forEach((el) => io.observe(el));
  }

  /* ---------- Landing: productos destacados ---------- */
  const featGrid = $("#featured-grid");
  if (featGrid && typeof PRODUCTS !== "undefined") {
    const picks = [
      "jabon-avena-miel",
      "serum-hialuronico",
      "champu-liquido",
      "crema-after-sun",
    ];
    const items = picks
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);
    featGrid.innerHTML = items
      .map((p) => {
        const prices = p.variants.map((v) => v.price).filter((x) => x != null);
        const from = prices.length ? Math.min(...prices) : null;
        const label = prices.length && p.variants.length > 1 ? "Desde " : "";
        return `
        <a class="card reveal" href="productos.html#cat-${p.cat}">
          <div class="card-media"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
          <div class="card-body">
            <h3>${p.name}</h3>
            <span class="tagline">${p.tagline}</span>
            <div class="price">${label}${COP(from)}</div>
          </div>
        </a>`;
      })
      .join("");
    $$("#featured-grid .reveal").forEach((el) => io.observe(el));
  }
})();
