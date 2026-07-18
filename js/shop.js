/* ============================================================
   Antares Native — Tienda: catálogo, carrito y pedido WhatsApp
   ============================================================ */
(function () {
  "use strict";
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const COP = window.COP;

  const STORE_KEY = "antares_cart_v1";

  /* ---------- Estado del carrito ---------- */
  let cart = load();
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch { return {}; }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch {}
  }
  const keyOf = (id, vi) => id + "::" + vi;

  function findProduct(id) { return PRODUCTS.find((p) => p.id === id); }

  /* ============================================================
     Render de chips (filtro) + secciones de productos
     ============================================================ */
  const chipsEl = $("#filters");
  const gridsEl = $("#catalog");
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

  chipsEl.innerHTML =
    `<button class="chip active" data-cat="all">Todo</button>` +
    CATEGORIES.map((c) => `<button class="chip" data-cat="${c.id}">${c.short}</button>`).join("");

  gridsEl.innerHTML = CATEGORIES.map((c) => {
    const items = PRODUCTS.filter((p) => p.cat === c.id);
    if (!items.length) return "";
    return `
      <section class="cat-section" id="cat-${c.id}" data-cat="${c.id}">
        <div class="cat-title reveal">
          <h2>${c.name}</h2><span>${items.length} productos</span>
        </div>
        <div class="product-grid">
          ${items.map(card).join("")}
        </div>
      </section>`;
  }).join("");

  function card(p) {
    const multi = p.variants.length > 1;
    const prices = p.variants.map((v) => v.price).filter((x) => x != null);
    const firstPrice = p.variants[0].price;
    const options = p.variants
      .map((v, i) => `<option value="${i}">${v.label}${v.price != null ? " · " + COP(v.price) : ""}</option>`)
      .join("");
    const priceLabel = multi && prices.length ? "Desde " : "";
    const showPrice = firstPrice != null ? priceLabel + COP(firstPrice) : "Consultar";
    return `
      <article class="card reveal" data-id="${p.id}">
        <div class="card-media">
          <span class="card-tag">${cat(p.cat).short}</span>
          <img src="${p.img}" alt="${p.name}" loading="lazy">
        </div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <span class="tagline">${p.tagline}</span>
          <p class="desc">${p.desc}</p>
          <div class="price" data-price>${showPrice}</div>
          <div class="card-controls">
            ${multi ? `<select class="variant-select" data-variant aria-label="Presentación">${options}</select>` : ""}
            <div class="card-add">
              <div class="qty">
                <button type="button" data-step="-1" aria-label="Menos">−</button>
                <input type="number" value="1" min="1" max="99" data-qty aria-label="Cantidad">
                <button type="button" data-step="1" aria-label="Más">+</button>
              </div>
              <button class="btn btn-primary btn-sm add-btn" data-add>Agregar</button>
            </div>
          </div>
        </div>
      </article>`;
  }
  function cat(id) { return CATEGORIES.find((c) => c.id === id) || {}; }

  /* Observa reveals recién creados */
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  $$(".reveal", gridsEl).forEach((el) => io.observe(el));

  /* ============================================================
     Interacción en tarjetas (delegación de eventos)
     ============================================================ */
  gridsEl.addEventListener("click", (e) => {
    const cardEl = e.target.closest(".card");
    if (!cardEl) return;
    const qtyInput = $("[data-qty]", cardEl);

    const step = e.target.closest("[data-step]");
    if (step) {
      let v = parseInt(qtyInput.value, 10) || 1;
      v = Math.min(99, Math.max(1, v + parseInt(step.dataset.step, 10)));
      qtyInput.value = v;
      return;
    }
    if (e.target.closest("[data-add]")) {
      const p = findProduct(cardEl.dataset.id);
      const sel = $("[data-variant]", cardEl);
      const vi = sel ? parseInt(sel.value, 10) : 0;
      const qty = Math.min(99, Math.max(1, parseInt(qtyInput.value, 10) || 1));
      addToCart(p, vi, qty);
      const btn = e.target.closest("[data-add]");
      btn.classList.add("added"); btn.textContent = "¡Agregado!";
      setTimeout(() => { btn.classList.remove("added"); btn.textContent = "Agregar"; }, 1200);
    }
  });

  /* Actualiza precio mostrado al cambiar presentación */
  gridsEl.addEventListener("change", (e) => {
    const sel = e.target.closest("[data-variant]");
    if (!sel) return;
    const cardEl = e.target.closest(".card");
    const p = findProduct(cardEl.dataset.id);
    const price = p.variants[parseInt(sel.value, 10)].price;
    $("[data-price]", cardEl).textContent = price != null ? COP(price) : "Consultar";
  });

  /* ============================================================
     Filtro por categoría
     ============================================================ */
  chipsEl.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    setActiveChip(chip.dataset.cat);
    const c = chip.dataset.cat;
    $$(".cat-section", gridsEl).forEach((sec) => {
      sec.style.display = c === "all" || sec.dataset.cat === c ? "" : "none";
    });
    if (c !== "all") {
      const sec = $("#cat-" + c);
      const y = sec.getBoundingClientRect().top + window.scrollY - 132;
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
  function setActiveChip(c) {
    $$(".chip", chipsEl).forEach((ch) => ch.classList.toggle("active", ch.dataset.cat === c));
  }

  /* Si llega con #cat-... en la URL, mostrar todo y desplazar */
  if (location.hash.startsWith("#cat-")) {
    setTimeout(() => {
      const sec = document.getElementById(location.hash.slice(1));
      if (sec) {
        const y = sec.getBoundingClientRect().top + window.scrollY - 132;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 120);
  }

  /* ============================================================
     Carrito
     ============================================================ */
  function addToCart(p, vi, qty) {
    const k = keyOf(p.id, vi);
    if (cart[k]) cart[k].qty = Math.min(99, cart[k].qty + qty);
    else cart[k] = { id: p.id, vi, qty };
    save(); renderCart(); bump();
    toast(`${p.name} agregado`);
  }
  function setQty(k, qty) {
    if (!cart[k]) return;
    qty = Math.max(1, Math.min(99, qty));
    cart[k].qty = qty; save(); renderCart();
  }
  function removeItem(k) { delete cart[k]; save(); renderCart(); }

  function totals() {
    let count = 0, sum = 0, hasQuote = false;
    Object.values(cart).forEach((it) => {
      const p = findProduct(it.id); if (!p) return;
      const price = p.variants[it.vi] ? p.variants[it.vi].price : null;
      count += it.qty;
      if (price == null) hasQuote = true; else sum += price * it.qty;
    });
    return { count, sum, hasQuote };
  }

  const cartEl = $("#cart");
  const overlay = $("#overlay");
  const itemsEl = $("#cart-items");
  const footEl = $("#cart-foot");

  function renderCart() {
    const entries = Object.entries(cart);
    if (!entries.length) {
      itemsEl.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <p>Tu carrito está vacío.<br>Agrega tus productos favoritos 🌿</p>
        </div>`;
      footEl.hidden = true;
    } else {
      itemsEl.innerHTML = entries.map(([k, it]) => {
        const p = findProduct(it.id); if (!p) return "";
        const v = p.variants[it.vi] || p.variants[0];
        const line = v.price != null ? COP(v.price * it.qty) : "Consultar";
        return `
          <div class="citem" data-key="${k}">
            <img src="${p.img}" alt="${p.name}">
            <div class="info">
              <h4>${p.name}</h4>
              <div class="var">${v.label}</div>
              <div class="row">
                <div class="qty">
                  <button type="button" data-cstep="-1" aria-label="Menos">−</button>
                  <input type="number" value="${it.qty}" min="1" max="99" data-cqty aria-label="Cantidad">
                  <button type="button" data-cstep="1" aria-label="Más">+</button>
                </div>
                <span class="line-price">${line}</span>
              </div>
              <button class="remove" data-remove>Quitar</button>
            </div>
          </div>`;
      }).join("");
      footEl.hidden = false;
    }
    const { count, sum, hasQuote } = totals();
    $("#cart-total-val").innerHTML =
      COP(sum) +
      (hasQuote ? ' <small style="font-family:var(--sans);font-size:.72rem;color:var(--muted);font-weight:400">+ ítems a consultar</small>' : "");
    // Badge
    $$(".cart-btn .count").forEach((b) => {
      b.textContent = count;
      b.classList.toggle("show", count > 0);
    });
  }

  itemsEl.addEventListener("click", (e) => {
    const row = e.target.closest(".citem"); if (!row) return;
    const k = row.dataset.key;
    if (e.target.closest("[data-remove]")) return removeItem(k);
    const step = e.target.closest("[data-cstep]");
    if (step) {
      const inp = $("[data-cqty]", row);
      setQty(k, (parseInt(inp.value, 10) || 1) + parseInt(step.dataset.cstep, 10));
    }
  });
  itemsEl.addEventListener("change", (e) => {
    const inp = e.target.closest("[data-cqty]"); if (!inp) return;
    setQty(e.target.closest(".citem").dataset.key, parseInt(inp.value, 10) || 1);
  });

  /* Abrir / cerrar carrito */
  function openCart() { cartEl.classList.add("open"); overlay.classList.add("show"); document.body.style.overflow = "hidden"; }
  function closeCart() { cartEl.classList.remove("open"); overlay.classList.remove("show"); document.body.style.overflow = ""; }
  $$("[data-open-cart]").forEach((b) => b.addEventListener("click", openCart));
  $("#cart-close").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });

  function bump() {
    $$(".cart-btn").forEach((b) => {
      b.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }],
        { duration: 380, easing: "ease-out" }
      );
    });
  }

  /* ============================================================
     Pedido por WhatsApp
     ============================================================ */
  $("#cart-checkout").addEventListener("click", () => {
    const entries = Object.entries(cart);
    if (!entries.length) { toast("Tu carrito está vacío"); return; }
    const { sum, hasQuote } = totals();
    let lines = entries.map(([, it], i) => {
      const p = findProduct(it.id); const v = p.variants[it.vi] || p.variants[0];
      const lt = v.price != null ? COP(v.price * it.qty) : "a consultar";
      return `${i + 1}. ${p.name} — ${v.label} · x${it.qty} · ${lt}`;
    });
    let msg =
      "🌿 *Nuevo pedido — Antares Native*\n\n" +
      lines.join("\n") +
      `\n\n*Total: ${COP(sum)}*` +
      (hasQuote ? "  _(+ ítems por consultar)_" : "") +
      "\n\n_El total no incluye envío._\n\n" +
      "Mis datos para el pedido:\n" +
      "• Nombre:\n• Ciudad y dirección:\n• Forma de pago:";
    window.open(waLink(msg), "_blank");
  });

  /* Estado inicial */
  renderCart();
})();
