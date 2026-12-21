// Menu, services dropdown, and accessible tabs. Everything works without JS except tab switching (all panels show).
(() => {
  const nav = document.getElementById("main-nav");
  const menuBtn = document.querySelector(".menu-toggle");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }
  document.querySelectorAll(".sub-toggle").forEach((btn) => {
    const li = btn.closest(".has-sub");
    btn.addEventListener("click", () => {
      const open = li.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!li.contains(e.target) && li.classList.contains("open")) {
        li.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
    li.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { li.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); }
    });
  });
  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    };
    root.classList.add("is-ready");
    select(tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0]);
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        const k = e.key;
        if (k === "ArrowRight" || k === "ArrowLeft" || k === "Home" || k === "End") {
          e.preventDefault();
          const n = k === "Home" ? 0 : k === "End" ? tabs.length - 1 : (i + (k === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
          select(tabs[n], true);
        }
      });
    });
  });
})();

// Post table of contents: open on wide screens, collapsed on phones so the article starts in view.
(() => {
  const wide = window.matchMedia("(min-width: 901px)");
  const sync = () => document.querySelectorAll(".toc-d").forEach((d) => { d.open = wide.matches; });
  sync();
  wide.addEventListener("change", sync);
})();

// Motion: header state, scroll reveals (staggered), image unveils. Content is never hidden without JS
// (styles key off html.js) and nothing moves for people who ask for reduced motion.
(() => {
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    // At the bottom of the page the header slides away; it returns on the next scroll up.
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    header.classList.toggle("is-hidden", atBottom);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Long town lists on phones: show 8, then a button (same pattern as the agency's live sites).
  if (window.matchMedia("(max-width: 640px)").matches) {
    document.querySelectorAll(".town-links").forEach((list) => {
      const items = [...list.children];
      if (items.length <= 8) return;
      items.slice(8).forEach((li) => li.classList.add("is-more"));
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-ghost btn-sm more-towns";
      btn.textContent = `Show all ${items.length} towns`;
      btn.addEventListener("click", () => { items.forEach((li) => li.classList.remove("is-more")); btn.remove(); items[8].querySelector("a")?.focus(); });
      list.after(btn);
    });
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const groups = ".why-list, .trail, .quote-row, .town-links, .includes, .team, .post-list, .county-list, .city-services, .other-services, .industries, .stat-inner, .cred-inner, .faq-list, .ticks, .contact-lines";
  const singles = "main .section-head, main .section .prose, main .split > *, .why-head, .signs, .quote-side, .cta-inner > *, .area-map:not(.hero .area-map), .tabs, .post-body > h2";
  const marked = new Set();
  const mark = (el, i) => { if (el.closest(".hero") || marked.has(el)) return; el.classList.add("rv"); el.style.setProperty("--i", Math.min(i, 6)); marked.add(el); };
  document.querySelectorAll(groups).forEach((g) => { if (g.classList.contains("swipe")) mark(g, 0); else [...g.children].forEach((el, i) => mark(el, i)); });
  document.querySelectorAll(singles).forEach((el) => mark(el, 0));
  document.querySelectorAll(".split-media, .why-head, .team > li").forEach((el) => { if (!el.closest(".hero")) el.classList.add("rv-img"); });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  marked.forEach((el) => io.observe(el));
})();

// Service-area map: a real pan-and-zoom map (Leaflet + OpenStreetMap), loaded only when it nears the viewport.
(() => {
  const figs = document.querySelectorAll("[data-live-map]");
  if (!figs.length) return;
  const BASE = "https://unpkg.com/leaflet@1.9.4/dist/";
  let loading;
  const loadLeaflet = () => (loading ||= new Promise((resolve, reject) => {
    const css = Object.assign(document.createElement("link"), { rel: "stylesheet", href: BASE + "leaflet.css", integrity: "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=", crossOrigin: "" });
    const js = Object.assign(document.createElement("script"), { src: BASE + "leaflet.js", integrity: "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=", crossOrigin: "" });
    js.onload = () => resolve(window.L);
    js.onerror = reject;
    document.head.append(css, js);
  }));
  const html = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  const build = (fig, L) => {
    const data = JSON.parse(fig.querySelector(".map-data").textContent);
    const svg = fig.querySelector("svg");
    const box = document.createElement("div");
    box.className = "lmap";
    if (svg) box.style.aspectRatio = `${svg.viewBox.baseVal.width} / ${svg.viewBox.baseVal.height}`;
    fig.insertBefore(box, svg);
    const touch = window.matchMedia("(pointer: coarse)").matches;
    // Never trap the page scroll: wheel zoom only after a click, and on touch screens one finger scrolls the page.
    const map = L.map(box, { scrollWheelZoom: false, dragging: !touch, touchZoom: !touch, tap: false, zoomSnap: 0.25, minZoom: 8, maxZoom: 15 });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
    map.on("click", () => map.scrollWheelZoom.enable());
    box.addEventListener("mouseleave", () => map.scrollWheelZoom.disable());

    const dot = (cls, size) => L.divIcon({ className: "lm-icon", html: `<span class="lm ${cls}"></span>`, iconSize: [size, size], iconAnchor: [size / 2, size / 2], popupAnchor: [0, -size / 2] });
    const o = data.office;
    const dest = encodeURIComponent(`${o.street}, ${o.city}`);
    L.marker([o.lat, o.lng], { icon: dot("lm-office", 22), title: "Halvorsen office in Fort Collins", zIndexOffset: 1000 })
      .addTo(map)
      .bindTooltip("Our office", { permanent: true, direction: "right", offset: [12, 0], className: "lm-label lm-label-office" })
      .bindPopup(`<strong>${html(o.name)}</strong><br>${html(o.street)}<br>${html(o.city)}<br><a href="https://www.google.com/maps/dir/?api=1&destination=${dest}" rel="noopener" target="_blank">Get directions</a>`);

    let here = null;
    data.towns.forEach((t) => {
      const on = t.s === data.here;
      const m = L.marker([t.lat, t.lng], { icon: dot(on ? "lm-here" : "lm-town", on ? 18 : 10), title: t.n, riseOnHover: true, zIndexOffset: on ? 900 : 0 }).addTo(map);
      m.bindTooltip(html(t.n), { permanent: on, direction: "top", offset: [0, on ? -11 : -6], className: on ? "lm-label lm-label-here" : "lm-label" });
      const facts = `${html(t.c)} County, ${t.mi} mi from our office`;
      m.bindPopup(on ? `<strong>${html(t.n)}</strong><br>${facts}` : `<strong>${html(t.n)}</strong><br>${facts}<br><a href="${t.href}">Bookkeeping in ${html(t.n)}</a>`);
      if (on) here = [t.lat, t.lng];
    });

    if (here) {
      L.polyline([[o.lat, o.lng], here], { className: "lm-route", color: "#b8733d", weight: 2.5, dashArray: "5 7", interactive: false }).addTo(map);
      map.fitBounds(L.latLngBounds([[o.lat, o.lng], here]).pad(0.9), { maxZoom: 11 });
    } else {
      map.fitBounds(L.latLngBounds(data.towns.map((t) => [t.lat, t.lng]).concat([[o.lat, o.lng]])).pad(0.06));
    }
    fig.classList.add("is-live");
    new ResizeObserver(() => map.invalidateSize()).observe(box);
  };

  const start = (fig) => loadLeaflet().then((L) => build(fig, L)).catch(() => { /* keep the drawn map */ });
  if (!("IntersectionObserver" in window)) { figs.forEach(start); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); start(e.target); } });
  }, { rootMargin: "400px 0px" });
  figs.forEach((f) => io.observe(f));
})();


// First section fills exactly the screen below the header (and breadcrumbs), so nothing peeks in from the next section.
(() => {
  const hero = document.querySelector("main .hero");
  if (!hero) return;
  const fit = () => {
    const top = hero.getBoundingClientRect().top + window.scrollY;
    document.documentElement.style.setProperty("--hero-top", `${Math.round(top)}px`);
  };
  fit();
  window.addEventListener("resize", fit, { passive: true });
  window.addEventListener("load", fit);
})();

// Why choose us: the photo follows whichever point is hovered, focused or tapped.
(() => {
  const list = document.querySelector(".why-list[data-why], .why-list");
  const stack = document.querySelector(".why-stack");
  if (!list || !stack) return;
  const imgs = [...stack.querySelectorAll("img")];
  const items = [...list.querySelectorAll("li[data-why]")];
  const show = (li) => {
    const n = +li.dataset.why;
    if (!imgs[n]) return;
    items.forEach((x) => x.classList.toggle("is-on", x === li));
    imgs.forEach((im, i) => im.classList.toggle("is-on", i === n));
  };
  // Load the other photos after the page settles so the swap is instant.
  addEventListener("load", () => setTimeout(() => imgs.forEach((im) => (im.loading = "eager")), 1200));
  items.forEach((li) => {
    li.addEventListener("mouseenter", () => show(li));
    li.addEventListener("click", () => show(li));
  });
})();

// At the very bottom, the green closing band and footer fill the whole screen (the header slides away on scroll down).
(() => {
  const band = document.querySelector(".cta-band");
  const foot = document.querySelector(".site-footer");
  if (!band || !foot) return;
  const fit = () => {
    band.style.minHeight = "";
    const need = innerHeight - foot.offsetHeight;
    if (need > band.offsetHeight) band.style.minHeight = `${need}px`;
  };
  fit();
  addEventListener("load", fit);
  addEventListener("resize", fit);
})();
