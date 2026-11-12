(function () {
  "use strict";
  const S = window.SITE, P = window.PROJECTS || [], PATHS = window.ICONS || {};
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
  const NS = "http://www.w3.org/2000/svg";
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const safe = fn => { try { fn(); } catch (e) { console.error(e); } };
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let lang = get("lang") || ((navigator.language || "").toLowerCase().startsWith("fa") ? "fa" : "en");
  if (!S.i18n[lang]) lang = "en";

  function icon(name) {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "ico");
    const p = document.createElementNS(NS, "path"); p.setAttribute("d", PATHS[name] || PATHS.code); s.appendChild(p); return s;
  }
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800); };
  const num = n => lang === "fa" ? n.toLocaleString("fa-IR") : String(n);

  // ---------- render everything in the current language ----------
  function render() {
    const T = S.i18n[lang], U = T.ui, d = document.documentElement;
    d.lang = lang; d.dir = lang === "fa" ? "rtl" : "ltr"; document.title = T.title;
    $$("[data-t]").forEach(n => (n.textContent = U[n.dataset.t]));
    $$("#menu a").forEach((a, i) => (a.textContent = U.nav[i]));
    $("#nav-toggle").textContent = U.menu; $("#lang").textContent = U.langBtn; $("#lang").setAttribute("aria-label", U.langLabel);
    $("#top").setAttribute("aria-label", U.top); $("#lb-x").setAttribute("aria-label", U.close); $("#lb-x").textContent = "×";
    $("#name").textContent = T.fullName; $("#foot-name").textContent = T.fullName; $("#foot-rights").textContent = U.rights;
    $("#tagline").textContent = T.tagline; $("#subtitle").textContent = T.subtitle;
    $("#cta1").textContent = U.seeWork; $("#cta2").textContent = U.touch;
    const ph = $("#photo"); ph.src = S.photo; ph.alt = T.fullName;
    $("#role").textContent = T.roles.join(" · "); paintTheme();
    const fillList = (id, fn) => { const n = document.getElementById(id); n.textContent = ""; fn(n); };
    fillList("about-text", n => T.about.forEach(t => n.appendChild(el("p", "", t))));
    fillList("priorities", n => T.priorities.forEach((t, i) => { const li = el("li"); li.append(el("span", "pri-n", num(i + 1)), t); n.appendChild(li); }));
    fillList("timeline", n => T.journey.forEach(j => { const li = el("li", "tl-item glass"); li.append(el("h3", "", j.title), el("p", "", j.text)); n.appendChild(li); }));
    fillList("skills-grid", n => T.skills.forEach((g, i) => {
      const c = el("article", "glass skill"), h = el("h3"); h.append(icon(S.skillIcons[i]), g.title); c.appendChild(h);
      const ul = el("ul", "chips"); g.items.forEach(x => ul.appendChild(el("li", "", x))); c.appendChild(ul); n.appendChild(c);
    }));
    fillList("projects-grid", n => P.forEach(p => {
      const L = p[lang] || p.en, c = el("article", "glass project" + (p.featured ? " featured" : ""));
      const media = el("div", "p-media");
      if (p.image) { const im = new Image(); im.src = p.image; im.alt = p.name + U.shot; im.loading = "lazy"; im.onerror = () => im.remove(); media.appendChild(im);
        }
      const body = el("div", "p-body");
      if (p.featured) body.appendChild(el("span", "badge", U.featured));
      const h = el("h3", "", p.name); if (p.version) h.appendChild(el("small", "", " v" + p.version)); body.appendChild(h);
      body.appendChild(el("p", "", L.description || U.noDesc));
      const meta = (label, arr) => { const m = el("div", "meta"); m.appendChild(el("strong", "", label)); const u = el("ul", "chips"), has = arr && arr.length;
        (has ? arr : [U.toBeAdded]).forEach(x => u.appendChild(el("li", has ? "" : "muted", x))); m.appendChild(u); body.appendChild(m); };
      meta(U.tech, p.tech); meta(U.features, L.features);
      body.appendChild(el("p", "status", U.status + (L.status || U.toBeAdded)));
      const act = el("div", "actions");
      [["GitHub", p.github], ["Download", p.download]].forEach(([t, u]) => {
        if (u) { const a = el("a", "btn", t); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer"; act.appendChild(a); }
        else act.appendChild(el("span", "btn off", t + U.soon));
      });
      body.appendChild(act); c.append(media, body); n.appendChild(c);
    }));
    fillList("philosophy-grid", n => T.philosophy.forEach(p => { const c = el("article", "glass phil"); c.append(el("h3", "", p.title), el("p", "", p.text)); n.appendChild(c); }));
    fillList("future-list", n => T.future.forEach(f => n.appendChild(el("li", "", f))));
    fillList("socials-grid", n => S.socials.filter(s => s.url || s.copy).forEach(s => {
      const has = !!s.url, a = el(has ? "a" : s.copy ? "button" : "div", "glass social");
      if (s.copy) { a.type = "button"; a.setAttribute("aria-label", s.name + ": " + s.handle); a.addEventListener("click", async () => { try { await navigator.clipboard.writeText(s.handle); } catch (e) {} toast(S.i18n[lang].ui.copied); }); }
      if (has) { a.href = s.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", s.name); }
      const t = el("span", "s-t"); t.append(el("b", "", s.name), el("em", "", s.handle ? "@" + s.handle : has ? "@" + S.username : U.linkSoon));
      a.append(icon(s.id), t); n.appendChild(a);
    }));
    $("#email-text").textContent = S.email; $("#copy-email").textContent = U.copy;
    [["#c-gh", "github"], ["#c-li", "linkedin"]].forEach(([q, id]) => { const s = S.socials.find(x => x.id === id), a = $(q); if (s && s.url) a.href = s.url; else a.classList.add("off"); });
    $("#year").textContent = num(new Date().getFullYear()).replace(/٬/g, "");
    $$("#menu a").forEach(a => a.classList.remove("active")); spy();
  }

  // copy email
  $("#copy-email").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(S.email); } catch (e) { const r = document.createRange(); r.selectNodeContents($("#email-text")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand("copy"); }
    toast(S.i18n[lang].ui.copied);
  });
  // language switch
  $("#lang").addEventListener("click", () => {
    lang = lang === "fa" ? "en" : "fa"; put("lang", lang);
    render();
  });
  // lightbox
  const lb = $("#lb");
  function openLB(src, alt) { $("#lb-img").src = src; $("#lb-img").alt = alt; lb.hidden = false; $("#lb-x").focus(); }
  const closeLB = () => { lb.hidden = true; };
  lb.addEventListener("click", closeLB); addEventListener("keydown", e => { if (e.key === "Escape") closeLB(); });
  // scroll: progress bar, back-to-top, active nav, reveal
  let spyIO;
  function spy() {
    if (spyIO) spyIO.disconnect(); if (!("IntersectionObserver" in window)) return;
    spyIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(s => spyIO.observe(s));
  }
  safe(() => {
    const b = $("#top");
    const f = () => b.classList.toggle("show", scrollY > 600);
    addEventListener("scroll", f, { passive: true }); f();
    b.addEventListener("click", () => scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }));
    const t = $("#nav-toggle"), m = $("#menu");
    t.addEventListener("click", () => { const o = m.classList.toggle("open"); t.setAttribute("aria-expanded", o); });
    m.addEventListener("click", e => { if (e.target.tagName === "A") { m.classList.remove("open"); t.setAttribute("aria-expanded", "false"); } });
  });
  // theme follows the system setting (no manual switch)
  function paintTheme() { const m = $('meta[name="theme-color"]'); if (m) m.content = matchMedia("(prefers-color-scheme: dark)").matches ? "#0B1020" : "#f7f8fc"; }
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paintTheme);
  safe(render);
  addEventListener("error", e => console.warn("Site error:", e.message));
})();
