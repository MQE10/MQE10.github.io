/* ==========================================================
   Portafolio — lógica de UI (sin frameworks)
   Todo el contenido vive en data.js (window.DATA)
   ========================================================== */
(() => {
  const D = window.DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const h = (tag, attrs = {}, html = "") => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "style" && typeof v === "object") Object.assign(el.style, v);
      else if (k.startsWith("--")) el.style.setProperty(k, v);
      else el.setAttribute(k, v);
    }
    el.innerHTML = html;
    return el;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- tema ---------- */
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
    else if (matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";
  } catch {}
  $("#theme-toggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  });

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("is-on"), 2200);
  }
  async function copy(text, label = "Copiado") {
    try { await navigator.clipboard.writeText(text); toast(`✓ ${label}`); } catch { toast(text); }
  }

  /* ---------- HERO ---------- */
  function splitChars(el, text, baseDelay) {
    el.innerHTML = "";
    [...text].forEach((c, i) => {
      const s = h("span", { class: "char" }, c === " " ? "&nbsp;" : esc(c));
      s.style.animationDelay = `${baseDelay + i * 35}ms`;
      el.appendChild(s);
    });
  }
  splitChars($("#hero-first"), D.first, 150);
  splitChars($("#hero-last"), D.last, 150 + D.first.length * 35);
  $("#hero-status").textContent = `${D.status} · ${D.location}`;
  $("#hero-tagline").textContent = D.tagline;
  const cv = $("#cv-link");
  cv.href = D.cv;

  // rotador de roles con efecto "decode"
  const glyphs = "!<>-_\\/[]{}=+*^?#01";
  async function scramble(el, text) {
    const len = Math.max(el.textContent.length, text.length);
    for (let f = 0; f <= 18; f++) {
      let out = "";
      for (let i = 0; i < len; i++) {
        const done = i < (f / 18) * len;
        out += done ? (text[i] || "") : glyphs[(Math.random() * glyphs.length) | 0];
      }
      el.textContent = out;
      await sleep(28);
    }
    el.textContent = text;
  }
  (async () => {
    const el = $("#role-rotator");
    let i = 0;
    el.textContent = D.roles[0];
    if (reduced) return;
    while (true) {
      await sleep(2600);
      i = (i + 1) % D.roles.length;
      await scramble(el, D.roles[i]);
    }
  })();

  // profile.json que se escribe solo
  (async () => {
    const pre = $("#profile-json");
    const p = D.profile;
    const lines = [
      `<span class="p">{</span>`,
      ...Object.entries(p).map(([k, v], i, arr) => {
        const val = Array.isArray(v)
          ? `<span class="p">[</span>${v.map((x) => `<span class="s">"${esc(x)}"</span>`).join('<span class="p">, </span>')}<span class="p">]</span>`
          : typeof v === "number" || typeof v === "boolean"
          ? `<span class="n">${v}</span>`
          : `<span class="s">"${esc(v)}"</span>`;
        return `  <span class="k">"${esc(k)}"</span><span class="p">:</span> ${val}${i < arr.length - 1 ? '<span class="p">,</span>' : ""}`;
      }),
      `<span class="p">}</span>`,
    ];
    if (reduced) { pre.innerHTML = lines.join("\n"); return; }
    await sleep(900);
    for (let i = 0; i < lines.length; i++) {
      pre.innerHTML = lines.slice(0, i + 1).join("\n") + '<span class="caret"></span>';
      await sleep(140);
    }
  })();

  // stats con contador
  const statsEl = $("#hero-stats");
  D.stats.forEach((s, i) => {
    statsEl.appendChild(h("div", { class: "stat reveal", "--d": `${i * 90}ms` },
      `<div class="stat__num"><span class="grad" data-count="${s.n}">0</span><span class="grad">${esc(s.suffix || "")}</span></div><div class="stat__label">${esc(s.label)}</div>`));
  });
  function countUp(el) {
    const target = +el.dataset.count;
    if (reduced) { el.textContent = target; return; }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- MARQUEE ---------- */
  const mq = $("#marquee");
  const words = [...D.marquee, ...D.marquee];
  mq.innerHTML = words.map((w) => `<span>${esc(w)}</span>`).join("");

  /* ---------- ABOUT ---------- */
  $("#about-text").innerHTML = D.intro.map((p, i) => `<p class="reveal" style="--d:${i * 80}ms">${p}</p>`).join("");
  $("#about-facts").innerHTML = D.facts.map((f, i) => `
    <div class="fact reveal" style="--d:${i * 70}ms">
      <span class="fact__ico" aria-hidden="true">${f.ico}</span>
      <div><div class="fact__label">${esc(f.label)}</div><div class="fact__value">${esc(f.value)}</div><div class="fact__sub">${esc(f.sub)}</div></div>
    </div>`).join("");

  /* ---------- numeración automática de secciones ---------- */
  $$("main .section__idx").forEach((el, i) => (el.textContent = String(i + 1).padStart(2, "0")));

  /* ---------- ROL EN COLHER ---------- */
  const C = D.colher;
  $("#role-lead").innerHTML = C.lead;
  const lvlColor = Object.fromEntries(C.levels.map((l) => [l.key, l.color]));
  const lvlName = Object.fromEntries(C.levels.map((l) => [l.key, l.name]));
  const rolesGrid = $("#roles-grid");
  C.roles.forEach((r, i) => {
    const el = h("button", { class: "role reveal", type: "button", "data-lvl": r.lvl, "--c": lvlColor[r.lvl], "--d": `${(i % 4) * 60}ms`, "aria-label": `${r.name}: ${r.what} Evidencia: ${r.proof}` }, `
      <div class="role__inner">
        <div class="role__face">
          <div class="role__top"><span class="role__ico" aria-hidden="true">${r.ico}</span><span class="role__lvl">${esc(lvlName[r.lvl])}</span></div>
          <div class="role__name">${esc(r.name)}</div>
          <div class="role__what">${esc(r.what)}</div>
        </div>
        <div class="role__face role__face--back" aria-hidden="true">
          <span class="role__proof-l">evidencia</span>
          <div class="role__name">${esc(r.name)}</div>
          <div class="role__proof">${esc(r.proof)}</div>
        </div>
      </div>`);
    el.addEventListener("click", () => el.classList.toggle("is-flipped"));
    rolesGrid.appendChild(el);
  });
  const levelsEl = $("#role-levels");
  [{ key: "all", name: "Todos", desc: `${C.roles.length} roles`, color: "var(--accent)" }, ...C.levels].forEach((l, i) => {
    const n = l.key === "all" ? C.roles.length : C.roles.filter((r) => r.lvl === l.key).length;
    const b = h("button", { class: "cat", "aria-selected": String(i === 0), "aria-pressed": String(i === 0), "--c": l.color, title: l.desc }, `${esc(l.name)}<span class="n">${n}</span>`);
    b.addEventListener("click", () => {
      $$(".cat", levelsEl).forEach((x) => { x.setAttribute("aria-selected", String(x === b)); x.setAttribute("aria-pressed", String(x === b)); });
      $$(".role", rolesGrid).forEach((r) => r.classList.toggle("is-dim", l.key !== "all" && r.dataset.lvl !== l.key));
    });
    levelsEl.appendChild(b);
  });
  $("#principles").innerHTML = C.principles.map((p, i) => `
    <div class="principle reveal" style="--d:${i * 80}ms">
      <span class="principle__ico" aria-hidden="true">${p.ico}</span>
      <h4>${esc(p.title)}</h4><p>${esc(p.text)}</p>
    </div>`).join("");

  /* ---------- STACK: esfera 3D de tags + panel ---------- */
  const sphere = $("#tag-sphere");
  const allTags = D.stack.flatMap((c, ci) => c.items.map((it) => ({ name: it.n, ci })));
  const tagEls = allTags.map((t) => {
    const el = h("span", { class: "tag", "--c": D.stack[t.ci].color }, esc(t.name));
    sphere.appendChild(el);
    return el;
  });
  const pts = allTags.map((_, i) => {
    const n = allTags.length;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
    const th = Math.PI * (1 + Math.sqrt(5)) * i;
    return [Math.sin(phi) * Math.cos(th), Math.sin(phi) * Math.sin(th), Math.cos(phi)];
  });
  let rx = 0.3, ry = 0, vx = 0.0016, vy = 0.004, dragging = false, hover = false, lastX = 0, lastY = 0;
  sphere.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; sphere.setPointerCapture(e.pointerId); });
  sphere.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    vy = (e.clientX - lastX) * 0.0025; vx = -(e.clientY - lastY) * 0.0025;
    lastX = e.clientX; lastY = e.clientY;
  });
  sphere.addEventListener("pointerup", () => (dragging = false));
  sphere.addEventListener("pointerenter", () => (hover = true));
  sphere.addEventListener("pointerleave", () => (hover = false));
  let sphereVisible = false;
  new IntersectionObserver(([e]) => (sphereVisible = e.isIntersecting)).observe(sphere);
  function renderSphere() {
    requestAnimationFrame(renderSphere);
    if (!sphereVisible) return;
    const r = sphere.clientWidth * 0.4;
    if (!dragging) {
      const damp = hover ? 0.9 : 0.985;
      vx = vx * damp + (hover ? 0 : 0.0016 * (1 - damp));
      vy = vy * damp + (hover ? 0 : 0.004 * (1 - damp));
    }
    if (!reduced) { rx += vx; ry += vy; }
    const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
    pts.forEach(([x, y, z], i) => {
      const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
      const scale = (z2 + 2) / 3;
      const el = tagEls[i];
      el.style.transform = `translate(-50%,-50%) translate3d(${x1 * r}px,${y2 * r}px,0) scale(${scale})`;
      el.style.opacity = el.classList.contains("is-hl") ? 1 : 0.25 + ((z2 + 1) / 2) * 0.75;
      el.style.zIndex = String(Math.round((z2 + 1) * 100) + (el.classList.contains("is-hl") ? 300 : 0));
    });
  }
  renderSphere();

  const catsEl = $("#stack-cats");
  const itemsEl = $("#stack-items");
  function selectCat(ci) {
    $$(".cat", catsEl).forEach((b, i) => b.setAttribute("aria-selected", String(i === ci)));
    tagEls.forEach((el, i) => el.classList.toggle("is-hl", allTags[i].ci === ci));
    const c = D.stack[ci];
    itemsEl.innerHTML = c.items.map((it, i) => `
      <div class="skill" style="--d:${i * 50}ms; --c:${c.color}">
        <span class="skill__name">${esc(it.n)}</span><span class="skill__lvl">${esc(it.note || "")}</span>
        <div class="skill__bar"><span data-w="${it.lvl}"></span></div>
      </div>`).join("");
    requestAnimationFrame(() => requestAnimationFrame(() => $$(".skill__bar span", itemsEl).forEach((s) => (s.style.width = s.dataset.w + "%"))));
  }
  D.stack.forEach((c, i) => {
    const b = h("button", { class: "cat", role: "tab", "aria-selected": "false", "--c": c.color }, `${esc(c.cat)}<span class="n">${c.items.length}</span>`);
    b.addEventListener("click", () => selectCat(i));
    catsEl.appendChild(b);
  });
  selectCat(0);

  /* ---------- PROYECTO INSIGNIA: pipeline animado ---------- */
  const F = D.featured;
  $("#featured-intro").innerHTML = `
    <div>
      <p class="mono kicker">${esc(F.kicker)}</p>
      <h3>${F.title}</h3>
      ${F.desc.map((p) => `<p>${p}</p>`).join("")}
    </div>
    <div class="featured__badges">${F.badges.map((b, i) => `<span class="badge ${i < 2 ? "badge--hot" : ""}">${esc(b)}</span>`).join("")}</div>`;

  const flow = $("#engine-flow");
  const con = $("#engine-console");
  const met = $("#engine-metrics");
  let engine = "openai";
  let runId = 0;

  function drawFlow() {
    const E = F.engines[engine];
    flow.innerHTML = E.nodes.map((n, i) => `
      <div class="node ${n.ai ? "node--ai" : ""}" data-i="${i}">
        <span class="node__ico" aria-hidden="true">${n.ico}</span>
        <div><span class="node__name">${esc(n.name)}</span><span class="node__sub">${esc(n.sub)}</span></div>
      </div>`).join("");
    // conectores SVG entre nodos
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("engine__svg");
    flow.prepend(svg);
    requestAnimationFrame(() => {
      const fr = flow.getBoundingClientRect();
      const icons = $$(".node__ico", flow).map((el) => el.getBoundingClientRect());
      const vertical = innerWidth <= 900;
      let html = `<defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent-2)"/></linearGradient></defs>`;
      for (let i = 0; i < icons.length - 1; i++) {
        const a = icons[i], b = icons[i + 1];
        const x1 = vertical ? a.left + a.width / 2 - fr.left : a.right - fr.left + 6;
        const y1 = vertical ? a.bottom - fr.top + 4 : a.top + a.height / 2 - fr.top;
        const x2 = vertical ? b.left + b.width / 2 - fr.left : b.left - fr.left - 6;
        const y2 = vertical ? b.top - fr.top - 4 : b.top + b.height / 2 - fr.top;
        html += `<path id="ep${i}" d="M${x1},${y1} L${x2},${y2}" stroke="var(--line-strong)" stroke-width="2" stroke-dasharray="4 6" fill="none"/>`;
        html += `<circle r="4" fill="url(#lg)" opacity="0"><animateMotion dur="1s" begin="indefinite" fill="freeze" id="am${i}"><mpath href="#ep${i}"/></animateMotion></circle>`;
      }
      svg.innerHTML = html;
    });
    met.innerHTML = E.metrics.map((m) => `<div class="metric"><div class="metric__v grad">${esc(m.v)}</div><div class="metric__l">${esc(m.l)}</div></div>`).join("");
  }

  async function runFlow() {
    const my = ++runId;
    const E = F.engines[engine];
    con.innerHTML = "";
    const log = (cls, txt) => {
      const line = h("div", {}, `<span class="t-dim">${new Date().toLocaleTimeString("es-BO", { hour12: false })}</span> <span class="${cls}">${txt}</span>`);
      con.appendChild(line);
      while (con.children.length > 7) con.firstChild.remove();
    };
    while (my === runId) {
      for (let i = 0; i < E.nodes.length && my === runId; i++) {
        $$(".node", flow).forEach((n, k) => n.classList.toggle("is-active", k === i));
        for (const [cls, txt] of E.logs[i] || []) {
          if (my !== runId) return;
          log(cls, esc(txt));
          await sleep(reduced ? 200 : 520);
        }
        const am = document.getElementById("am" + i);
        if (am && !reduced) {
          am.parentElement.setAttribute("opacity", "1");
          try { am.beginElement(); } catch {}
          await sleep(1000);
          am.parentElement.setAttribute("opacity", "0");
        }
      }
      $$(".node", flow).forEach((n) => n.classList.remove("is-active"));
      await sleep(2200);
      if (my === runId) con.appendChild(h("div", { class: "t-dim" }, "────────── siguiente pedido ──────────"));
    }
  }

  const pill = $(".switch__pill");
  function placePill() {
    const on = $(".switch__opt.is-on");
    pill.style.width = on.offsetWidth + "px";
    pill.style.transform = `translateX(${on.offsetLeft - 4}px)`;
  }
  $$(".switch__opt").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.engine === engine) return;
    engine = b.dataset.engine;
    $$(".switch__opt").forEach((x) => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-checked", String(x === b)); });
    placePill();
    drawFlow();
    runFlow();
  }));
  let engineStarted = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !engineStarted) { engineStarted = true; runFlow(); }
  }, { threshold: 0.3 }).observe($(".engine"));
  drawFlow();
  requestAnimationFrame(placePill);
  let rT;
  addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(() => { drawFlow(); placePill(); }, 150); });

  /* ---------- PROYECTOS ---------- */
  const grid = $("#projects-grid");
  const cats = ["Todos", ...new Set(D.projects.flatMap((p) => p.cat))];
  const filters = $("#filters");
  cats.forEach((c, i) => {
    const b = h("button", { class: "cat", "aria-pressed": String(i === 0), "--c": "var(--accent)", "aria-selected": String(i === 0) },
      `${esc(c)}<span class="n">${c === "Todos" ? D.projects.length : D.projects.filter((p) => p.cat.includes(c)).length}</span>`);
    b.addEventListener("click", () => {
      $$(".cat", filters).forEach((x) => { x.setAttribute("aria-selected", String(x === b)); x.setAttribute("aria-pressed", String(x === b)); });
      $$(".card", grid).forEach((card) => {
        const show = c === "Todos" || card.dataset.cat.split("|").includes(c);
        card.classList.toggle("is-hidden", !show);
      });
    });
    filters.appendChild(b);
  });

  D.projects.forEach((p, i) => {
    const card = h("button", { class: `card reveal ${p.star ? "card--star" : ""}`, "--hue": p.hue, "--d": `${(i % 3) * 70}ms`, "data-cat": p.cat.join("|"), "aria-haspopup": "dialog" }, `
      <div class="card__top">
        <span class="card__ico" aria-hidden="true">${p.ico}</span>
        <span class="card__org">${esc(p.period)}</span>
      </div>
      ${p.star ? `<span><span class="ribbon">${esc(p.star)}</span></span>` : ""}
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <div class="card__tags">${p.stack.slice(0, p.star ? 7 : 5).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      <span class="card__more">ver detalle <span>→</span></span>`);
    card.addEventListener("click", () => openProject(p));
    if (finePointer && !reduced) {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", x * 100 + "%");
        card.style.setProperty("--my", y * 100 + "%");
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => (card.style.transform = ""));
    }
    grid.appendChild(card);
  });

  const modal = $("#modal");
  function openProject(p) {
    $("#modal-content").innerHTML = `
      <div class="modal__hero" style="--hue:${p.hue}">
        <span class="card__ico" style="--hue:${p.hue}" aria-hidden="true">${p.ico}</span>
        <h3 id="modal-title">${esc(p.title)}</h3>
        <p class="mono muted" style="margin:0;font-size:13px">${esc(p.period)} · ${esc(p.role || "")}</p>
      </div>
      <div class="modal__body" style="--hue:${p.hue}">
        <p style="margin:0;font-size:17px">${esc(p.long || p.summary)}</p>
        <div><h4>Lo más destacado</h4><ul>${p.highlights.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div><h4>Stack</h4><div class="card__tags">${p.stack.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>
        <p class="modal__note">🔒 Código privado (propiedad del cliente / empresa). Puedo mostrar una demo o explicar la arquitectura en una entrevista.</p>
      </div>`;
    modal.showModal();
  }
  $("#modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  /* ---------- EXPERIENCIA ---------- */
  const tl = $("#timeline");
  D.experience.forEach((j, i) => {
    tl.appendChild(h("article", { class: "job reveal", "--c": j.color, "--d": "0ms" }, `
      <div class="job__head">
        ${j.logo ? `<span class="job__logo" style="background:${j.logoBg || "#fff"}"><img src="${j.logo}" alt="Logo de ${esc(j.org)}" loading="lazy" width="44" height="44"></span>` : ""}
        <h3 class="job__role">${esc(j.role)} · <span class="job__org">${esc(j.org)}</span>${j.now ? '<span class="job__now">ACTUAL</span>' : ""}</h3>
        <span class="job__date">${esc(j.period)}</span>
      </div>
      ${j.phases ? `<div class="job__phases">${j.phases.map((p) => `<span class="phase"><b>${esc(p.when)}</b> · ${esc(p.what)}</span>`).join("")}</div>` : ""}
      <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      <div class="job__tags">${j.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>`));
  });
  if (D.brands) $("#brands").innerHTML = D.brands.map((b) => `<li class="brand-tile" style="background:${b.bg}" title="${esc(b.name)}"><img src="${b.logo}" alt="${esc(b.name)}" loading="lazy"></li>`).join("");
  $("#education").innerHTML = D.education.map((e, i) => `<div class="edu__item reveal" style="--d:${i * 80}ms"><span class="mono" style="font-size:12px">${esc(e.period)}</span><b>${esc(e.title)}</b><span>${esc(e.place)}</span></div>`).join("");

  /* ---------- CONTACTO ---------- */
  const IC = {
    mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    in: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>',
    gh: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    wa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.4L3 21Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2L9 9.5Z"/></svg>',
    cv: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 12v6m-3-3 3 3 3-3"/></svg>',
  };
  const links = [
    { ico: IC.mail, label: "Correo", val: D.email, copy: D.email, href: `mailto:${D.email}` },
    { ico: IC.in, label: "LinkedIn", val: "mauricio-quispe-estrada", href: D.linkedin },
    { ico: IC.gh, label: "GitHub", val: "@" + D.github, href: `https://github.com/${D.github}` },
    { ico: IC.wa, label: "WhatsApp", val: D.phone, href: `https://wa.me/${D.phone.replace(/\D/g, "")}` },
    { ico: IC.cv, label: "Curriculum", val: "Descargar CV (PDF)", href: D.cv, download: true },
  ];
  const cl = $("#contact-links");
  links.forEach((l, i) => {
    const a = h("a", { class: "clink reveal", href: l.href, "--d": `${i * 70}ms`, ...(l.download ? { download: "" } : { target: "_blank", rel: "noopener" }) },
      `<span class="clink__ico">${l.ico}</span><span><span class="clink__label">${l.label}</span><span class="clink__val">${esc(l.val)}</span></span><span class="clink__go">${l.copy ? "copiar" : "↗"}</span>`);
    if (l.copy) a.addEventListener("click", (e) => { e.preventDefault(); copy(l.copy, "Correo copiado"); });
    cl.appendChild(a);
  });
  $("#footer-copy").textContent = `© ${new Date().getFullYear()} ${D.name} · ${D.location}`;

  /* ---------- TERMINAL ---------- */
  const out = $("#term-out");
  const input = $("#term-input");
  const body = $("#term-body");
  const hist = [];
  let hIdx = 0;
  const print = (html) => { out.appendChild(h("pre", {}, html)); body.scrollTop = body.scrollHeight; };
  const COMMANDS = {
    help: () => `<span class="t-acc">Comandos disponibles:</span>
  <span class="t-cy">whoami</span>       quién soy
  <span class="t-cy">skills</span>       stack técnico
  <span class="t-cy">projects</span>     lista de proyectos  (<span class="t-cy">open &lt;n&gt;</span> para ver uno)
  <span class="t-cy">experience</span>   historial laboral
  <span class="t-cy">roles</span>        los 12 roles que cubro en Colher
  <span class="t-cy">ai</span>           cómo uso IA en producción
  <span class="t-cy">contact</span>      cómo contactarme
  <span class="t-cy">cv</span>           descargar curriculum
  <span class="t-cy">theme</span>        cambiar claro/oscuro
  <span class="t-cy">clear</span>        limpiar pantalla`,
    whoami: () => `<span class="t-user">${esc(D.name)}</span> — ${esc(D.roles[0])}
${esc(D.location)} · Ingeniero de Sistemas (UPDS)
${esc(D.tagline)}`,
    skills: () => D.stack.map((c) => `<span class="t-acc">${esc(c.cat.padEnd(18))}</span>${c.items.map((i) => esc(i.n)).join(", ")}`).join("\n"),
    projects: () => D.projects.map((p, i) => `<span class="t-dim">[${String(i + 1).padStart(2, "0")}]</span> <span class="t-cy">${esc(p.title)}</span> <span class="t-dim">— ${esc(p.period)}</span>`).join("\n") + `\n\n<span class="t-dim">tip: escribe</span> open 1`,
    open: (a) => {
      const p = D.projects[(+a[0] || 0) - 1];
      if (!p) return `<span class="t-warn">uso: open &lt;número&gt;  (1-${D.projects.length})</span>`;
      setTimeout(() => openProject(p), 250);
      return `abriendo <span class="t-cy">${esc(p.title)}</span>...`;
    },
    experience: () => D.experience.map((j) => `<span class="t-acc">${esc(j.period.padEnd(22))}</span>${esc(j.role)} @ <span class="t-cy">${esc(j.org)}</span>`).join("\n"),
    roles: () => D.colher.levels.map((l) => `<span class="t-acc">[${esc(l.name)}]</span>\n` + D.colher.roles.filter((r) => r.lvl === l.key).map((r) => `  ${r.ico} ${esc(r.name)}`).join("\n")).join("\n"),
    ai: () => D.aiStory.map((l) => esc(l)).join("\n"),
    contact: () => `correo    <span class="t-cy">${esc(D.email)}</span>
linkedin  <span class="t-cy">${esc(D.linkedin)}</span>
github    <span class="t-cy">github.com/${esc(D.github)}</span>`,
    cv: () => { cv.click(); return "descargando CV..."; },
    theme: () => { $("#theme-toggle").click(); return `tema: <span class="t-cy">${root.dataset.theme}</span>`; },
    clear: () => { out.innerHTML = ""; return null; },
    sudo: () => `<span class="t-warn">nice try.</span> este incidente será reportado 🙃`,
    ls: () => `<span class="t-cy">apis/</span>  <span class="t-cy">middlewares/</span>  <span class="t-cy">ia/</span>  cv.pdf  README.md`,
    "cat": (a) => a[0] === "README.md" ? COMMANDS.whoami() : `<span class="t-warn">cat: ${esc(a[0] || "")}: no existe</span>`,
    hire: () => `<span class="t-user">✓ excelente decisión.</span> escríbeme a <span class="t-cy">${esc(D.email)}</span>`,
  };
  function run(cmdline) {
    const raw = cmdline.trim();
    print(`<span class="t-user">mauricio@colher</span>:<span class="t-path">~</span>$ ${esc(raw)}`);
    if (!raw) return;
    hist.push(raw); hIdx = hist.length;
    const [cmd, ...args] = raw.split(/\s+/);
    const fn = COMMANDS[cmd.toLowerCase()];
    const res = fn ? fn(args) : `<span class="t-warn">comando no encontrado: ${esc(cmd)}</span> — prueba <span class="t-cy">help</span>`;
    if (res) print(res);
  }
  print(`<span class="t-acc">mauricio.dev</span> shell v2.0 — escribe <span class="t-cy">help</span> para empezar`);
  $("#term-form").addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && hIdx > 0) { input.value = hist[--hIdx]; e.preventDefault(); }
    if (e.key === "ArrowDown") { hIdx = Math.min(hist.length, hIdx + 1); input.value = hist[hIdx] || ""; }
    if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(COMMANDS).filter((k) => k.startsWith(input.value));
      if (m.length === 1) input.value = m[0] + " ";
    }
  });
  body.addEventListener("click", () => input.focus({ preventScroll: true }));
  const chips = $("#term-chips");
  ["help", "whoami", "roles", "ai", "projects", "hire"].forEach((c) => {
    const b = h("button", { type: "button" }, `$ ${c}`);
    b.addEventListener("click", () => run(c));
    chips.appendChild(b);
  });

  /* ---------- NAV / SCROLL ---------- */
  const nav = $("#nav");
  const bar = $("#progress-bar");
  const fill = $("#timeline-fill");
  const sections = $$("main section[id]");
  const navLinks = $$("#nav-links a");
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle("is-scrolled", y > 30);
    bar.style.width = (y / (document.documentElement.scrollHeight - innerHeight)) * 100 + "%";
    // timeline: la línea se llena según avanzas
    const r = tl.getBoundingClientRect();
    const k = Math.min(Math.max((innerHeight * 0.6 - r.top) / r.height, 0), 1);
    fill.style.height = k * 100 + "%";
    // link activo
    let cur = "";
    for (const s of sections) if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id;
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + cur));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = $("#nav-links").classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  navLinks.forEach((a) => a.addEventListener("click", () => { $("#nav-links").classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }));

  /* ---------- REVEAL ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      $$("[data-count]", e.target).forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- CURSOR + MAGNÉTICOS + TILT ---------- */
  if (finePointer && !reduced) {
    document.body.classList.add("has-pointer");
    const glow = $(".cursor-glow");
    let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; });
    (function loop() {
      gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
      glow.style.transform = `translate(${gx - 260}px, ${gy - 260}px)`;
      requestAnimationFrame(loop);
    })();
    $$(".magnetic").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      b.addEventListener("pointerleave", () => (b.style.transform = ""));
    });
    const tilt = $(".tilt");
    tilt.addEventListener("pointermove", (e) => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    tilt.addEventListener("pointerleave", () => (tilt.style.transform = ""));
  }

  /* ---------- easter egg: konami ---------- */
  const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kIdx = 0;
  addEventListener("keydown", (e) => {
    kIdx = e.key === konami[kIdx] ? kIdx + 1 : 0;
    if (kIdx === konami.length) { kIdx = 0; document.body.animate([{ filter: "hue-rotate(0)" }, { filter: "hue-rotate(360deg)" }], { duration: 2000 }); toast("🎮 modo dev desbloqueado"); }
  });
})();
