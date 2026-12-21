// Static site generator for the Halvorsen sample site. No dependencies.
// Usage: node src/build.mjs   ->  writes dist/
import { RIDGE_FRONT, RIDGE_BACK } from "./ridge-data.mjs";
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE, SERVICES, CITIES, FORT_COLLINS, citySlug, cityBySlug, milesFromOffice, testimonialsFor, BLOG_POSTS,
} from "./site.mjs";
import { PHOTOS } from "./photos.mjs";

// Content fingerprints so browsers fetch new CSS/JS after every change.
const ver = (f) => crypto.createHash("sha1").update(fs.readFileSync(new URL(f, import.meta.url))).digest("hex").slice(0, 10);
const CSS_V = ver("./styles.css");
const JS_V = ver("./site.js");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const CONTENT = path.join(ROOT, "content");
const BUILD_DATE = "2026-12-20";

const readJSON = (p) => JSON.parse(fs.readFileSync(path.join(CONTENT, p), "utf8"));
const exists = (p) => fs.existsSync(path.join(CONTENT, p));

// ---------- text helpers ----------
const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const inline = (s = "") =>
  esc(s).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => {
    const ext = /^https?:/.test(href);
    return `<a href="${href}"${ext ? ' rel="noopener"' : ""}>${text}</a>`;
  });
const plain = (s = "") => String(s).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const paras = (arr = []) => arr.map((p) => `<p>${inline(p)}</p>`).join("\n");
const serviceBySlug = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));
const abs = (p) => SITE.url + p;
// Headings: keep number-word compounds like "20-minute" from breaking at the hyphen (U+2011).
const hd = (s = "") => esc(s).replace(/(\d)-(?=[a-z])/g, "$1&#8209;");

// ---------- icons (one stroke family, 1.6px, round joins) ----------
const ICON = {
  phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  quote: '<path d="M9 7c-3 1-4.5 3.5-4.5 7v3h5v-5H7c0-2 .8-3.3 2.5-4zM19 7c-3 1-4.5 3.5-4.5 7v3h5v-5H17c0-2 .8-3.3 2.5-4z"/>',
  wrench: '<path d="M14.5 4.2a4.8 4.8 0 0 0-4.3 6.6L4 17v3h3l6.2-6.2a4.8 4.8 0 0 0 6.6-4.3l-2.9 1.1-2.4-2.4z"/>',
  cup: '<path d="M5 9h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8.5 4v2.5M12 4v2.5"/>',
  pint: '<path d="M7 8h9v10.5a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 7 18.5z"/><path d="M16 11h1.5a1.5 1.5 0 0 1 1.5 1.5v2a1.5 1.5 0 0 1-1.5 1.5H16M7 8a2.6 2.6 0 0 1 4.5-2 2.6 2.6 0 0 1 4.5 2"/>',
  scissors: '<circle cx="6.5" cy="7" r="2.5"/><circle cx="6.5" cy="17" r="2.5"/><path d="M8.6 8.4 19 18M8.6 15.6 19 6"/>',
  house: '<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10.5V19h12v-8.5M10 19v-4.5h4V19"/>',
  people: '<circle cx="8.5" cy="8.5" r="2.6"/><circle cx="16" cy="9.5" r="2.2"/><path d="M3.5 19a5 5 0 0 1 10 0M13.5 19a3.6 3.6 0 0 1 7 0"/>',
  sprout: '<path d="M12 20v-8M12 12c0-3.5-2.5-6-6.5-6 0 3.5 2.5 6 6.5 6zM12 14c0-3 2.2-5.5 6.5-5.5 0 3-2.2 5.5-6.5 5.5z"/>',
  mountain: '<path d="M3 19 9.5 8l3.5 6 2-3 6 8z"/>',
  briefcase: '<rect x="4" y="8" width="16" height="11" rx="1.5"/><path d="M9 8V6h6v2M4 13h16"/>',
};
const icon = (name, cls = "icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICON[name]}</svg>`;

// ---------- brand ----------
// Two peaks; the right peak is a rising line chart (client logo description).
const MARK = `<svg class="mark" viewBox="0 0 64 40" aria-hidden="true" focusable="false">
  <path class="mark-peak" d="M2 37 L20 9 L29 22"/>
  <path class="mark-chart" d="M24 37 L33 26 L39 31 L48 15 L53 20 L62 4"/>
  <path class="mark-base" d="M2 37 H62"/>
</svg>`;
const LOGO = `<span class="logo">${MARK}<span class="logo-type"><span class="logo-name">HALVORSEN</span><span class="logo-sub">Tax &amp; Bookkeeping</span></span></span>`;

// Hero skyline: the real foothills profile west of Fort Collins, drawn as fine lines (see src/ridge-data.mjs).
const RIDGE = `<svg class="ridge" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <path class="ridge-back" d="${RIDGE_BACK}"/>
  <path class="ridge-line" d="${RIDGE_FRONT}" pathLength="1"/>
</svg>`;

// ---------- service-area map (real coordinates, equirectangular) ----------
const MAP = { lngMin: -105.58, latMax: 40.76, k: Math.cos((40.42 * Math.PI) / 180), s: 700, pad: 18 };
const project = (lat, lng) => [
  MAP.pad + (lng - MAP.lngMin) * MAP.k * MAP.s,
  MAP.pad + (MAP.latMax - lat) * MAP.s,
];
const LABEL = { // [dx, dy, anchor]
  bellvue: [-9, 4, "end"], laporte: [6, -9, "start"], longmont: [-9, 4, "end"], johnstown: [-9, 4, "end"],
  firestone: [9, -2, "start"], frederick: [9, 13, "start"], windsor: [8, 15, "start"], "estes-park": [0, 20, "middle"],
};
// Smooth curve through points (midpoint quadratic), so contours read as terrain, not zigzags.
function smooth(arr) {
  const p = arr.map(([la, ln]) => project(la, ln));
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2;
    d += ` Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const l = p[p.length - 1];
  return d + ` L${l[0].toFixed(1)} ${l[1].toFixed(1)}`;
}
const pts = (arr) => arr.map(([la, ln]) => project(la, ln).map((v) => v.toFixed(1)).join(",")).join(" ");
function serviceMap({ highlight = null, linkAll = true, title = "Map of the Northern Colorado towns Halvorsen serves" } = {}) {
  const [w, h] = project(40.04, -104.6).map((v) => Math.round(v + MAP.pad));
  const office = project(SITE.geo.lat, SITE.geo.lng);
  // Foothills: contour bands west of the plains.
  const contours = [0, 1, 2, 3, 4].map((i) => {
    const off = i * 0.045;
    return `<path class="m-contour" d="${smooth([
      [40.78, -105.16 - off], [40.66, -105.2 - off], [40.55, -105.15 - off], [40.45, -105.2 - off],
      [40.33, -105.16 - off], [40.22, -105.23 - off], [40.1, -105.2 - off], [40.02, -105.25 - off],
    ])}"/>`;
  }).join("");
  const i25 = `<polyline class="m-road m-i25" points="${pts([[40.78, -104.995], [40.6, -104.985], [40.45, -104.982], [40.3, -104.975], [40.15, -104.984], [40.02, -104.988]])}"/>`;
  const us34 = `<polyline class="m-road" points="${pts([[40.3772, -105.5217], [40.42, -105.36], [40.41, -105.2], [40.3978, -105.075], [40.405, -104.9], [40.4233, -104.7091], [40.43, -104.62]])}"/>`;
  const horsetooth = `<path class="m-water" d="M${project(40.61, -105.17).join(" ")} C${project(40.6, -105.19).join(" ")} ${project(40.52, -105.18).join(" ")} ${project(40.51, -105.165).join(" ")} C${project(40.52, -105.155).join(" ")} ${project(40.6, -105.16).join(" ")} ${project(40.61, -105.17).join(" ")}Z"/>`;
  const [i25x, i25y] = project(40.06, -104.99);
  const [us34x, us34y] = project(40.455, -105.29);
  let route = "";
  const towns = CITIES.map((c) => {
    const [x, y] = project(c.lat, c.lng);
    const [dx, dy, anchor] = LABEL[c.slug] || [9, 4, "start"];
    const on = highlight === c.slug;
    if (on) route = `<line class="m-route" x1="${office[0].toFixed(1)}" y1="${office[1].toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    const g = `<g class="m-town${on ? " is-here" : ""}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${on ? 7 : 4.5}"/><text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}">${esc(c.name)}</text></g>`;
    return linkAll && !on ? `<a href="/${citySlug(c.slug)}/" aria-label="Bookkeeping in ${esc(c.name)}, CO">${g}</a>` : g;
  }).join("");
  const mapData = {
    here: highlight,
    office: { lat: SITE.geo.lat, lng: SITE.geo.lng, name: SITE.name, street: SITE.address.street, city: `${SITE.address.city}, ${SITE.address.region} ${SITE.address.zip}` },
    towns: CITIES.map((c) => ({ s: c.slug, n: c.name, c: c.county, lat: c.lat, lng: c.lng, mi: milesFromOffice(c), href: `/${citySlug(c.slug)}/` })),
  };
  return `<figure class="area-map" data-live-map>
<script type="application/json" class="map-data">${JSON.stringify(mapData).replace(/</g, "\\u003c")}</script>
<svg viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="map-title-${highlight || "all"}">
<title id="map-title-${highlight || "all"}">${esc(title)}</title>
<rect class="m-bg" width="${w}" height="${h}" rx="6"/>
${contours}${horsetooth}${us34}${i25}
<text class="m-road-label" x="${(i25x + 6).toFixed(1)}" y="${i25y.toFixed(1)}">I-25</text>
<text class="m-road-label" x="${us34x.toFixed(1)}" y="${us34y.toFixed(1)}">US-34</text>
${route}${towns}
<g class="m-office"><circle cx="${office[0].toFixed(1)}" cy="${office[1].toFixed(1)}" r="8"/><circle class="m-office-dot" cx="${office[0].toFixed(1)}" cy="${office[1].toFixed(1)}" r="3"/>
<text x="${office[0].toFixed(1)}" y="${(office[1] + 24).toFixed(1)}" text-anchor="middle">Fort Collins</text></g>
</svg>
</figure>`;
}

// ---------- photos ----------
function photo(key, { sizes = "(min-width: 900px) 40vw, 100vw", cls = "", eager = false, alt } = {}) {
  const p = PHOTOS[key];
  if (!p) return `<div class="photo-missing ${cls}" role="img" aria-label="${esc(alt || key)}"></div>`;
  const src = (w) => `${p.url}${p.url.includes("?") ? "&" : "?"}w=${w}&q=75&auto=format&fit=crop${p.crop ? "&" + p.crop : ""}`;
  const set = [480, 800, 1200, 1600].map((w) => `${src(w)} ${w}w`).join(", ");
  return `<img class="${cls}" src="${src(800)}" srcset="${set}" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${esc(alt ?? p.alt)}"${p.pos ? ` style="object-position:${p.pos}"` : ""}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

// ---------- shared chrome ----------
const NAV = [
  { label: "About", href: "/about/" },
  { label: "Service Areas", href: "/service-areas/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];
function header(current) {
  const sub = SERVICES.map((s) => `<li><a href="/${s.slug}/"${current === `/${s.slug}/` ? ' aria-current="page"' : ""}><span>${s.name}</span></a></li>`).join("");
  const items = NAV.map((n) => `<li><a href="${n.href}"${current === n.href ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("");
  return `<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="wrap topbar-inner">
<p>${icon("clock")} Mon to Thu 8:30 to 5, Fri 8:30 to 1. Longer hours Feb 1 to Apr 15.</p>
<p class="topbar-es" lang="es">Se habla español</p>
</div></div>
<header class="site-header"><div class="wrap header-inner">
<a class="brand" href="/">${LOGO}</a>
<nav class="main-nav" id="main-nav" aria-label="Main">
<ul class="nav-list">
<li class="has-sub"><div class="sub-row"><a class="sub-link" href="/#services">Services</a><button class="sub-toggle" aria-expanded="false" aria-controls="services-menu" aria-label="Show the service list">${icon("chevron", "icon icon-sm")}</button></div>
<ul class="sub" id="services-menu">${sub}</ul></li>
${items}
</ul>
<div class="nav-actions">
<a class="nav-phone" href="tel:${SITE.phoneE164}">${icon("phone")}<span>${SITE.phone}</span></a>
<a class="btn btn-primary btn-sm" href="/contact/#book">Book a Free Call</a>
</div>
</nav>
<button class="menu-toggle" aria-expanded="false" aria-controls="main-nav">${icon("menu")}<span>Menu</span></button>
</div></header>`;
}

function footer() {
  const areas = CITIES.map((c) => `<li><a href="/${citySlug(c.slug)}/">${c.name}</a></li>`).join("");
  const svc = SERVICES.map((s) => `<li><a href="/${s.slug}/">${s.name}</a></li>`).join("");
  return `<footer class="site-footer">
<div class="wrap footer-grid">
<div class="footer-brand">
<a class="brand" href="/">${LOGO}</a>
<p>Enrolled Agent-led bookkeeping, tax, payroll and IRS help for Northern Colorado since 2014.</p>
<ul class="social">
<li><a href="${SITE.social.facebook}" rel="noopener">Facebook</a></li>
<li><a href="${SITE.social.linkedin}" rel="noopener">LinkedIn</a></li>
<li><a href="${SITE.social.instagram}" rel="noopener">Instagram</a></li>
<li><a href="${SITE.reviewUrl}" rel="noopener">Google reviews</a></li>
</ul>
</div>
<div><h2 class="footer-h">Services</h2><ul>${svc}</ul>
<h2 class="footer-h">Company</h2><ul><li><a href="/about/">About Ingrid</a></li><li><a href="/blog/">Blog</a></li><li><a href="/contact/">Contact</a></li><li><a href="/service-areas/">Service areas</a></li></ul></div>
<div class="footer-areas"><h2 class="footer-h">Towns we serve</h2><ul class="cols">${areas}</ul></div>
<div class="footer-contact"><h2 class="footer-h">Visit or call</h2>
<address>${SITE.legalName}<br>${SITE.address.street}<br>${SITE.address.city}, ${SITE.address.region} ${SITE.address.zip}</address>
<p><a href="tel:${SITE.phoneE164}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p>
<dl class="hours">${SITE.hours.map((h) => `<dt>${h.days}</dt><dd>${h.time}</dd>`).join("")}<dt>Saturday</dt><dd>Tax season only</dd></dl>
<p class="season">${SITE.seasonHours}</p>
</div>
</div>
<div class="wrap footer-base">
<p>&copy; 2026 ${SITE.legalName}. In-person meetings by appointment.</p>
<p><a href="/privacy-policy/">Privacy policy</a> · Sample build: fictional business for demonstration.</p>
</div>
</footer>`;
}

// ---------- JSON-LD ----------
const BIZ_ID = `${SITE.url}/#business`;
const PERSON_ID = `${SITE.url}/about/#ingrid`;
function bizNode() {
  return {
    "@type": "AccountingService", "@id": BIZ_ID, name: SITE.name, legalName: SITE.legalName, url: SITE.url + "/",
    logo: `${SITE.url}/assets/logo.svg`, image: SITE.ogImage, telephone: SITE.phoneE164, email: SITE.email,
    foundingDate: SITE.founded, priceRange: "Flat monthly fee, quoted after a free call",
    address: { "@type": "PostalAddress", streetAddress: SITE.address.street, addressLocality: SITE.address.city, addressRegion: SITE.address.region, postalCode: SITE.address.zip, addressCountry: "US" },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:30", closes: "17:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "08:30", closes: "13:00" },
    ],
    areaServed: [{ "@type": "City", name: "Fort Collins" }, ...CITIES.map((c) => ({ "@type": "City", name: c.name }))],
    knowsLanguage: ["en", "es"],
    founder: { "@id": PERSON_ID },
    sameAs: Object.values(SITE.social),
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: abs(`/${s.slug}/`) } })) },
  };
}
function personNode() {
  return {
    "@type": "Person", "@id": PERSON_ID, name: "Ingrid Halvorsen", jobTitle: "Owner, Enrolled Agent", worksFor: { "@id": BIZ_ID },
    url: abs("/about/"), alumniOf: { "@type": "CollegeOrUniversity", name: "Colorado State University" },
    memberOf: [{ "@type": "Organization", name: "National Association of Enrolled Agents" }, { "@type": "Organization", name: "Fort Collins Area Chamber of Commerce" }],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "license", name: "Enrolled Agent", recognizedBy: { "@type": "GovernmentOrganization", name: "Internal Revenue Service" } },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "certification", name: "QuickBooks Online ProAdvisor", recognizedBy: { "@type": "Organization", name: "Intuit" } },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "certification", name: "Xero Certified Advisor", recognizedBy: { "@type": "Organization", name: "Xero" } },
    ],
    knowsLanguage: "en", knowsAbout: ["Bookkeeping", "Tax preparation", "IRS representation", "Payroll"],
  };
}
const crumbsNode = (crumbs) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.href ? { item: abs(c.href) } : {}) })),
});
const faqNode = (items = []) => items.length ? {
  "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
} : null;
const serviceNode = (name, url, area) => ({
  "@type": "Service", name, serviceType: name, url: abs(url), provider: { "@id": BIZ_ID },
  areaServed: { "@type": "City", name: area },
});

// ---------- layout ----------
function layout({ urlPath, title, description, body, graph = [], crumbs = null, ogType = "website", noindex = false, robotsAll = true }) {
  const nodes = [bizNode(), ...graph.filter(Boolean)];
  if (crumbs) nodes.push(crumbsNode(crumbs));
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
  const crumbNav = crumbs && crumbs.length > 1 ? `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${crumbs.map((c, i) => i < crumbs.length - 1 ? `<li><a href="${c.href}">${esc(c.name)}</a></li>` : `<li aria-current="page">${esc(c.name)}</li>`).join("")}</ol></nav>` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${abs(urlPath)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(urlPath)}">
<meta property="og:image" content="${SITE.ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Halvorsen Tax &amp; Bookkeeping logo">
<meta name="twitter:image" content="${SITE.ogImage}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#183F30">
<script>document.documentElement.classList.add("js")</script>
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&display=swap">
<link rel="stylesheet" href="/assets/styles.css?v=${CSS_V}">
<script type="application/ld+json">${ld}</script>
</head>
<body>
${header(urlPath)}
${crumbNav}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/site.js?v=${JS_V}" defer></script>
</body>
</html>
`;
}

// ---------- reusable blocks ----------
const ctaButtons = (secondary = "call") => `<div class="actions">
<a class="btn btn-primary btn-lg" href="/contact/#book">Book a Free Call ${icon("arrow")}</a>
${secondary === "call" ? `<a class="btn btn-ghost btn-lg" href="tel:${SITE.phoneE164}">${icon("phone")} Call ${SITE.phone}</a>` : secondary}
</div>`;

function faqBlock(faq, id = "faq") {
  if (!faq || !faq.items?.length) return "";
  return `<section class="section faq" id="${id}" aria-labelledby="${id}-h"><div class="wrap narrow">
<p class="eyebrow">Common questions</p><h2 id="${id}-h">${esc(faq.h2)}</h2>
<div class="faq-list">${faq.items.map((f) => `<details><summary><span>${esc(f.q)}</span>${icon("chevron", "icon faq-chev")}</summary><div class="faq-a">${paras([f.a])}</div></details>`).join("")}</div>
</div></section>`;
}

function quoteBlock(t, cls = "") {
  return `<figure class="quote ${cls}">
${icon("quote", "icon quote-mark")}
<blockquote${t.lang ? ` lang="${t.lang}"` : ""}><p>${esc(t.quote)}</p></blockquote>
${t.translation ? `<p class="quote-translation">${esc(t.translation)}</p>` : ""}
<figcaption><strong>${esc(t.name)}</strong> <span>${esc(t.role)}</span></figcaption>
</figure>`;
}

function ctaBand(cta) {
  return `<section class="cta-band" aria-labelledby="cta-h"><div class="wrap cta-inner">
<div><h2 id="cta-h">${esc(cta.h2)}</h2><p>${inline(cta.text)}</p></div>
<div class="actions">
<a class="btn btn-light btn-lg" href="/contact/#book">Book a Free Call ${icon("arrow")}</a>
<a class="btn btn-outline-light btn-lg" href="tel:${SITE.phoneE164}">${icon("phone")} ${SITE.phone}</a>
</div>
</div></section>`;
}

const townLinks = (slugs = []) => `<ul class="town-links">${slugs.filter((s) => cityBySlug[s]).map((s) => {
  const c = cityBySlug[s];
  return `<li><a href="/${citySlug(s)}/"><span>${esc(c.name)}</span><small>${milesFromOffice(c)} mi</small></a></li>`;
}).join("")}</ul>`;

const HOME = readJSON("pages/home.json");
// The three people a new client meets; shown on every landing page right under the hero.
const TEAM = [
  { name: "Ingrid Halvorsen, EA", role: "Owner, Enrolled Agent", photo: "ingrid" },
  { name: "Marcus Delgado", role: "Senior Bookkeeper", photo: "marcus" },
  { name: "Priya Raman", role: "Payroll & Client Services", photo: "priya" },
];

// Per-service proof strip (each set is unique to its page).
const CRED_SETS = {
  bookkeeping: [["Closed by the 15th", "Every month, all year"], ["QuickBooks Online or Xero", "Whichever you already use"], ["One bookkeeper", "Assigned to your file for good"], ["Catch-up projects", "Scoped and priced before we start"]],
  "tax-preparation": [["Enrolled Agent review", "On every return we sign"], ["Form 1040 to 1120-S", "Personal and business returns"], ["Colorado returns", "Filed with the federal set"], ["Prior-year check", "Last two returns, new clients"]],
  payroll: [["1 to 50 employees", "The range we serve best"], ["Run in Gusto", "Direct deposit and tax filings"], ["Form 941", "Quarterly returns handled"], ["Colorado FAMLI", "Premiums reported each quarter"]],
  "irs-tax-resolution": [["Enrolled Agent", "Speaks to the IRS for you"], ["Notices answered", "Before the response date"], ["Unfiled years", "Prepared and brought current"], ["Payment plans", "Installment agreements arranged"]],
};
function credentialsBar(slug) {
  return `<section class="cred-bar" aria-label="At a glance"><div class="wrap cred-inner">
${CRED_SETS[slug].map(([v, l]) => `<div><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`).join("\n")}
</div></section>`;
}

// Industry cards: an icon picked from the industry name, so lists read at a glance on a phone.
const INDUSTRY_ICONS = [[/contract|trade|roof|hvac|plumb|construct|landscap|crew|haul|mechanic|build/i, "wrench"],
  [/restaurant|coffee|cafe|caf\u00e9|food|diner|bakery|kitchen/i, "cup"], [/brew|taproom|distill|winer|bar\b/i, "pint"],
  [/salon|stylist|barber|beauty|spa\b/i, "scissors"], [/real estate|rental|landlord|propert|agent|lodg|vacation/i, "house"],
  [/farm|ranch|acreage|garden|agri/i, "sprout"], [/outfit|guide|ski|trail|outdoor|tourism|mountain/i, "mountain"],
  [/famil|household|individual|retire|side|job|w-2/i, "people"]];
const industryIcon = (name) => (INDUSTRY_ICONS.find(([re]) => re.test(name)) || [null, "briefcase"])[1];
// First sentence only: long explanations stay in the FAQ and service pages, cards stay scannable.
const firstSentence = (t) => { const m = t.match(/^.*?[.!?](?=\s+[A-Z(])/s); return m ? m[0] : t; };
const firstSentences = (t, n) => { let out = "", rest = t; for (let i = 0; i < n && rest; i++) { const f = firstSentence(rest); out += (out ? " " : "") + f; rest = rest.slice(f.length).trim(); } return out; };
// Section heading with a short eyebrow label, the pattern all four reference sites use.
const head = (eyebrow, h2, intro = "", id = "") => `<div class="section-head"><p class="eyebrow">${esc(eyebrow)}</p><h2${id ? ` id="${id}"` : ""}>${esc(h2)}</h2>${intro ? `<p>${inline(intro)}</p>` : ""}</div>`;
// Service selector: one panel at a time, each with a photo, a short summary and a checklist.
function servicesTabs(items) {
  return `<div class="tabs" data-tabs>
<div class="tab-list" role="tablist" aria-label="Services">
${items.map((it, i) => `<button role="tab" id="tab-${it.service}" aria-controls="panel-${it.service}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${serviceBySlug[it.service].name}</button>`).join("")}
</div>
${items.map((it) => { const sv = serviceBySlug[it.service]; return `<div class="tab-panel tab-panel-photo" role="tabpanel" id="panel-${sv.slug}" aria-labelledby="tab-${sv.slug}">
<figure class="panel-photo">${photo(SERVICE_PHOTO[sv.slug], { sizes: "(min-width: 900px) 40vw, 100vw" })}</figure>
<div class="panel-copy"><h3>${sv.name}</h3><p>${inline(it.text)}</p>
${it.bullets ? `<ul class="ticks">${it.bullets.map((x) => `<li>${icon("check")}<span>${inline(x)}</span></li>`).join("")}</ul>` : ""}
<a class="btn btn-primary" href="/${sv.slug}/">Explore ${sv.name} ${icon("arrow")}</a></div>
</div>`; }).join("")}
</div>`;
}
const swipeHint = `<p class="swipe-hint" aria-hidden="true">Swipe for more ${icon("arrow", "icon icon-sm")}</p>`;

// Image cards for the four services, used on the home page and every landing page.
const SERVICE_PHOTO = { bookkeeping: "desk", "tax-preparation": "taxForms", payroll: "staff", "irs-tax-resolution": "irsLetter" };
function serviceCards(items) {
  return `<ul class="svc-cards">${items.map((it) => {
    const sv = serviceBySlug[it.service];
    return `<li><a href="/${sv.slug}/">${photo(SERVICE_PHOTO[sv.slug], { sizes: "(min-width: 900px) 24vw, (min-width: 600px) 45vw, 100vw" })}<div><h3>${sv.name}</h3><p>${inline(plain(firstSentence(it.text)))}</p><span class="text-link">Learn more ${icon("arrow", "icon icon-sm")}</span></div></a></li>`;
  }).join("")}</ul>`;
}
function industryCards(items, { short = false } = {}) {
  return `<ul class="serve-grid swipe">${items.map((it) => `<li>${icon(industryIcon(it.name), "icon serve-icon")}<h3>${hd(it.name)}</h3><p>${inline(short ? firstSentence(it.text) : it.text)}</p></li>`).join("")}</ul>${swipeHint}`;
}

// ---------- pages ----------
const pages = [];
const add = (urlPath, html) => pages.push({ urlPath, html });

function renderHome() {
  const d = readJSON("pages/home.json");
  const tests = testimonialsFor("home");
  const svcTabs = d.services.items.map((it, i) => {
    const s = serviceBySlug[it.service];
    return { s, it, i };
  });
  const body = `
<section class="hero hero-home"><div class="wrap hero-grid">
<div class="hero-copy">
<h1>${esc(d.h1)}</h1>
<p class="lead">${inline(firstSentence(d.heroLead))}</p>
<ul class="chips">${d.heroChips.map((c) => `<li>${icon("check", "icon icon-sm")}${esc(c)}</li>`).join("")}</ul>
${ctaButtons()}
</div>
<figure class="hero-portrait">
${photo("ingrid", { eager: true, sizes: "(min-width: 900px) 34vw, 90vw", alt: "Ingrid Halvorsen, Enrolled Agent and owner of Halvorsen Tax & Bookkeeping" })}
<figcaption><strong>Ingrid Halvorsen, EA</strong><span>Owner</span></figcaption>
</figure>
</div>${RIDGE}</section>
<section class="stat-bar" aria-label="At a glance"><div class="wrap stat-inner">
${d.stats.map((st) => `<div><strong>${esc(st.value)}</strong><span>${esc(st.label)}</span></div>`).join("")}
</div></section>

<section class="section about-teaser"><div class="wrap split">
<div class="split-media split-portrait">${photo("ingridReading", { sizes: "(min-width: 900px) 34vw, 100vw" })}</div>
<div class="prose"><p class="eyebrow">About Ingrid Halvorsen, EA</p><h2>${esc(d.about.h2)}</h2>${"<p>" + inline(firstSentence(d.about.paragraphs[0])) + "</p>"}
<p><a class="btn btn-ghost" href="/about/">About Ingrid ${icon("arrow")}</a></p></div>
</div></section>

<section class="section services-tabs tint" id="services" aria-labelledby="svc-h"><div class="wrap">
${head("Our services", d.services.h2, d.services.intro, "svc-h")}
${servicesTabs(d.services.items.map((it) => ({ service: it.service, text: it.summary, bullets: it.bullets })))}
</div></section>



<section class="section why why-green"><div class="wrap split split-top">
<div class="why-head"><p class="eyebrow">Why choose us</p><h2>${esc(d.why.h2)}</h2>${photo("advising", { sizes: "(min-width: 900px) 35vw, 100vw", cls: "why-photo" })}</div>
<div><ul class="why-list swipe">${d.why.items.map((it) => `<li><h3>${hd(it.title)}</h3><p>${inline(firstSentence(it.text))}</p></li>`).join("")}</ul>${swipeHint}</div>
</div></section>

<section class="section"><div class="wrap">
${head("How it works", d.process.h2)}
<ol class="trail">${d.process.steps.map((st) => `<li><h3>${hd(st.title)}</h3><p>${inline(st.text)}</p></li>`).join("")}</ol>
</div></section>

<section class="section testimonials tint"><div class="wrap">
${head("Client reviews", d.testimonialsH2)}
<div class="quote-row swipe">${tests.map((t) => quoteBlock(t)).join("")}</div>${swipeHint}
<p class="center"><a class="text-link" href="${SITE.reviewUrl}" rel="noopener">Read our Google reviews ${icon("arrow", "icon icon-sm")}</a></p>
</div></section>

${faqBlock(d.faq)}

<section class="section areas tint-sand"><div class="wrap split">
<div class="prose"><p class="eyebrow">Service areas</p><h2>${esc(d.areas.h2)}</h2><p>${inline(firstSentence(d.areas.intro))}</p>
${townLinks(CITIES.map((c) => c.slug))}
<p><a class="text-link" href="/service-areas/">All service areas ${icon("arrow", "icon icon-sm")}</a></p></div>
${serviceMap({})}
</div></section>
${ctaBand(d.cta)}`;
  add("/", layout({
    urlPath: "/", title: d.title, description: d.metaDescription, body,
    graph: [{ "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url + "/", name: SITE.name, alternateName: SITE.shortName, publisher: { "@id": BIZ_ID }, inLanguage: "en-US" }, personNode(), faqNode(d.faq.items)],
  }));
}

function renderService(slug) {
  // The person this service's "expert" section talks about, so photo, label and button match the text.
  const ex = {
    bookkeeping: { photo: "marcus", alt: "Marcus Delgado, Senior Bookkeeper", eyebrow: "Your bookkeeper", cta: "Meet the team", href: "/about/#team" },
    payroll: { photo: "priya", alt: "Priya Raman, Payroll & Client Services Manager", eyebrow: "Your payroll manager", cta: "Meet the team", href: "/about/#team" },
  }[slug] || { photo: "ingridReading", alt: "Ingrid Halvorsen, EA, reviewing a client file", eyebrow: "Your Enrolled Agent", cta: "About Ingrid", href: "/about/" };
  const d = readJSON(`services/${slug}.json`);
  const s = serviceBySlug[slug];
  const photoKey = SERVICE_PHOTO[slug];
  const crumbs = [{ name: "Home", href: "/" }, { name: s.name }];
  const body = `
<section class="hero hero-page"><div class="wrap hero-grid">
<div class="hero-copy"><h1>${esc(d.h1)}</h1><p class="lead">${inline(firstSentence(d.heroLead))}</p>${ctaButtons()}</div>
<figure class="hero-media">${photo(photoKey, { eager: true, sizes: "(min-width: 900px) 40vw, 100vw" })}</figure>
</div>${RIDGE}</section>
${credentialsBar(slug)}
<section class="section"><div class="wrap">
${head("What is included", d.includes.h2)}
<ul class="include-cards swipe">${d.includes.items.map((it) => `<li>${icon("check", "icon include-icon")}<h3>${hd(it.title)}</h3><p>${inline(firstSentence(it.text))}</p></li>`).join("")}</ul>${swipeHint}
</div></section>
<section class="section tint"><div class="wrap">
${head("Who we work with", d.whoNeeds.h2)}
${industryCards(d.whoNeeds.items, { short: true })}
<div class="signs-row"><h2>${esc(d.signs.h2)}</h2><ul class="ticks">${d.signs.items.map((x) => `<li>${icon("check")}<span>${inline(x)}</span></li>`).join("")}</ul></div>
</div></section>
<section class="section"><div class="wrap split">
<div class="split-media split-portrait">${photo(ex.photo, { sizes: "(min-width: 900px) 34vw, 100vw", alt: ex.alt })}</div>
<div class="prose"><p class="eyebrow">${ex.eyebrow}</p><h2>${esc(d.expert.h2)}</h2>${"<p>" + inline(firstSentence(d.expert.paragraphs[0])) + "</p>"}
<p><a class="btn btn-ghost" href="${ex.href}">${ex.cta} ${icon("arrow")}</a></p></div>
</div></section>
<section class="section tint-sand"><div class="wrap">
${head("How it works", d.howWeStart.h2)}
<ol class="trail">${d.howWeStart.steps.map((st) => `<li><h3>${hd(st.title)}</h3><p>${inline(st.text)}</p></li>`).join("")}</ol>
</div></section>
${faqBlock(d.faq)}
<section class="section tint"><div class="wrap">
${head("Related services", d.otherServices.h2)}
<ul class="other-services">${d.otherServices.items.map((it) => `<li><a href="/${it.service}/"><h3>${serviceBySlug[it.service].name}</h3><p>${inline(plain(firstSentence(it.text)))}</p><span class="text-link">${icon("arrow", "icon icon-sm")}</span></a></li>`).join("")}</ul>
</div></section>
<section class="section"><div class="wrap">
${head("Service areas", d.areas.h2, d.areas.intro)}
${townLinks(d.areas.cities)}
</div></section>
${ctaBand(d.cta)}`;
  add(`/${slug}/`, layout({
    urlPath: `/${slug}/`, title: d.title, description: d.metaDescription, body, crumbs,
    graph: [serviceNode(s.name, `/${slug}/`, "Fort Collins"), faqNode(d.faq.items)],
  }));
}

function renderCity(slug) {
  const d = readJSON(`cities/${slug}.json`);
  const c = cityBySlug[slug];
  const url = `/${citySlug(slug)}/`;
  const tests = testimonialsFor(`city:${slug}`);
  const crumbs = [{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas/" }, { name: c.name }];
  const body = `
<section class="hero hero-home hero-city"><div class="wrap hero-grid">
<div class="hero-copy"><h1>${esc(d.h1)}</h1><p class="lead">${inline(firstSentence(d.heroLead))}</p>
<p class="hero-meta">${icon("pin", "icon icon-sm")}<span>${c.county} County</span><span aria-hidden="true">·</span><span>${milesFromOffice(c)} mi to the office</span></p>
${ctaButtons()}</div>
<figure class="hero-portrait">${photo("ingrid", { eager: true, sizes: "(min-width: 900px) 34vw, 90vw", alt: `Ingrid Halvorsen, EA, who works with ${c.name} clients` })}<figcaption><strong>Ingrid Halvorsen, EA</strong><span>Owner</span></figcaption></figure>
</div>${RIDGE}</section>
<section class="stat-bar" aria-label="At a glance"><div class="wrap stat-inner">
${HOME.stats.map((st) => `<div><strong>${esc(st.value)}</strong><span>${esc(st.label)}</span></div>`).join("")}
</div></section>
<section class="section team-strip"><div class="wrap">
<div class="team-strip-head"><div><p class="eyebrow">Your team</p><h2>Meet the team serving ${esc(c.name)}</h2><p>${inline(firstSentence(d.people.paragraphs[0]))}</p></div>
${tests.map((t) => quoteBlock(t, "quote-side")).join("")}</div>
<ul class="team-mini">${TEAM.map((m) => `<li>${photo(m.photo, { sizes: "72px", alt: m.name })}<p><strong>${esc(m.name)}</strong><span>${esc(m.role)}</span></p></li>`).join("")}</ul>
</div></section>
<section class="section services-tabs tint"><div class="wrap">
${head("Our services", d.services.h2, d.services.intro)}
${servicesTabs(d.services.items.map((it) => ({ service: it.service, text: firstSentence(it.text) })))}
</div></section>
<section class="section"><div class="wrap split">
<div class="prose"><p class="eyebrow">Serving ${esc(c.name)}</p><h2>${esc(d.local.h2)}</h2>${"<p>" + inline(firstSentence(d.local.paragraphs[0])) + "</p>"}</div>
${serviceMap({ highlight: slug, linkAll: true, title: `Map showing ${c.name} and the Halvorsen office in Fort Collins` })}
</div></section>
<section class="section tint-sand"><div class="wrap">
${head("Who we work with", `Who we help in ${c.name}`)}
${industryCards(d.industries.items, { short: true })}
</div></section>
${faqBlock(d.faq)}
<section class="section"><div class="wrap">
${head("Nearby towns", "Nearby towns we serve", d.nearby.intro)}
${townLinks(d.nearby.cities)}
</div></section>
${ctaBand(d.cta)}`;
  add(url, layout({
    urlPath: url, title: d.title, description: d.metaDescription, body, crumbs,
    graph: [serviceNode(`Bookkeeping in ${c.name}, CO`, url, c.name), faqNode(d.faq.items)],
  }));
}

function renderHub() {
  const d = readJSON("pages/service-areas.json");
  const crumbs = [{ name: "Home", href: "/" }, { name: "Service Areas" }];
  const body = `
<section class="hero hero-page"><div class="wrap hero-grid">
<div class="hero-copy"><h1>${esc(d.h1)}</h1><p class="lead">${inline(d.heroLead)}</p>${ctaButtons()}</div>
<figure class="hero-portrait">${photo("ingrid", { eager: true, sizes: "(min-width: 900px) 34vw, 90vw", alt: "Ingrid Halvorsen, EA, who serves clients across Northern Colorado" })}<figcaption><strong>Ingrid Halvorsen, EA</strong><span>Owner</span></figcaption></figure>
</div>${RIDGE}</section>
<section class="section"><div class="wrap">
${head("Find your town", "Every town we serve, on one map")}
${serviceMap({ linkAll: true })}
</div></section>
<section class="section"><div class="wrap narrow prose"><h2>${esc(d.intro.h2)}</h2>${"<p>" + inline(firstSentence(d.intro.paragraphs[0])) + "</p>"}</div></section>
${d.groups.map((g, i) => `<section class="section ${i % 2 ? "" : "tint"}"><div class="wrap">
<div class="section-head"><h2>${esc(g.h2)}</h2><p>${inline(firstSentence(g.intro))}</p></div>
<ul class="county-list">${g.cities.map((x) => {
    const c = cityBySlug[x.slug];
    return `<li><a href="/${citySlug(x.slug)}/"><h3>${hd(c.name)}</h3><small>${milesFromOffice(c)} mi</small></a><p>${inline(firstSentence(x.blurb))}</p></li>`;
  }).join("")}</ul>
</div></section>`).join("")}
<section class="section tint-sand"><div class="wrap narrow prose"><h2>${esc(d.remote.h2)}</h2>${"<p>" + inline(firstSentence(d.remote.paragraphs[0])) + "</p>"}</div></section>
${ctaBand(d.cta)}`;
  add("/service-areas/", layout({ urlPath: "/service-areas/", title: d.title, description: d.metaDescription, body, crumbs }));
}

function renderAbout() {
  const d = readJSON("pages/about.json");
  const crumbs = [{ name: "Home", href: "/" }, { name: "About" }];
  const team = { "Ingrid Halvorsen, EA": "ingrid", "Marcus Delgado": "marcus", "Priya Raman": "priya" };
  const body = `
<section class="hero hero-home hero-about"><div class="wrap hero-grid">
<div class="hero-copy"><h1>${esc(d.h1)}</h1><p class="lead">${inline(d.heroLead)}</p>${ctaButtons()}</div>
<figure class="hero-portrait">${photo("ingrid", { eager: true, sizes: "(min-width: 900px) 34vw, 90vw", alt: "Portrait of Ingrid Halvorsen, EA" })}<figcaption><strong>Ingrid Halvorsen, EA</strong><span>Owner since 2014</span></figcaption></figure>
</div>${RIDGE}</section>
<section class="section"><div class="wrap narrow prose"><h2>${esc(d.story.h2)}</h2>${d.story.paragraphs.slice(0, 3).map((p) => "<p>" + inline(firstSentence(p)) + "</p>").join("")}</div></section>
<section class="section tint"><div class="wrap">
<div class="section-head"><h2>${esc(d.credentials.h2)}</h2><p>${inline(d.credentials.intro)}</p></div>
<dl class="ledger">${d.credentials.items.map((it) => `<div><dt>${esc(it.name)}</dt><dd>${inline(firstSentence(it.detail))}</dd></div>`).join("")}</dl>
</div></section>
<section class="section" id="team"><div class="wrap">
<div class="section-head"><h2>${esc(d.team.h2)}</h2></div>
<ul class="team">${d.team.members.map((m) => `<li>${photo(team[m.name], { sizes: "(min-width: 900px) 30vw, 90vw", alt: `Portrait of ${m.name}` })}<h3>${hd(m.name)}</h3><p class="role">${esc(m.role)}</p><p>${inline(firstSentences(m.bio, 2))}</p></li>`).join("")}</ul>
</div></section>
<section class="section tint-sand"><div class="wrap split">
<div class="prose"><h2>${esc(d.offHours.h2)}</h2>${"<p>" + inline(firstSentence(d.offHours.paragraphs[0])) + "</p>"}</div>
<div class="split-media">${photo("mountains", { sizes: "(min-width: 900px) 45vw, 100vw" })}</div>
</div></section>
<section class="section"><div class="wrap">
<div class="section-head"><h2>${esc(d.values.h2)}</h2></div>
<ul class="why-list why-wide">${d.values.items.map((it) => `<li><h3>${hd(it.title)}</h3><p>${inline(firstSentence(it.text))}</p></li>`).join("")}</ul>
</div></section>
${faqBlock(d.faq)}
${ctaBand(d.cta)}`;
  add("/about/", layout({ urlPath: "/about/", title: d.title, description: d.metaDescription, body, crumbs, graph: [personNode(), faqNode(d.faq.items), { "@type": "AboutPage", url: abs("/about/"), mainEntity: { "@id": PERSON_ID } }] }));
}

function renderContact() {
  const d = readJSON("pages/contact.json");
  const crumbs = [{ name: "Home", href: "/" }, { name: "Contact" }];
  const body = `
<section class="hero hero-page hero-contact" id="book"><div class="wrap hero-grid">
<div class="hero-copy"><h1>${esc(d.h1)}</h1><p class="lead">${inline(d.heroLead)}</p></div>
<div class="booking">
<h2>${esc(d.calendar.h2)}</h2><p>${inline(d.calendar.text)}</p>
<div class="calendar-embed" data-ghl-calendar="Free 20-Minute Discovery Call">
<!-- Replace this block with the GoHighLevel calendar iframe + embed script for "Free 20-Minute Discovery Call". -->
<p><strong>Free 20-Minute Discovery Call</strong></p>
<p>Booking calendar loads here.</p>
<a class="btn btn-primary btn-lg" href="tel:${SITE.phoneE164}">${icon("phone")} Or call ${SITE.phone}</a>
</div>
</div>
</div>${RIDGE}</section>
<section class="section"><div class="wrap contact-grid contact-info">
<div class="prose"><h2>${esc(d.visit.h2)}</h2>${paras(d.visit.paragraphs)}<p class="es-note" lang="es">${inline(d.spanish.text)}</p></div>
<ul class="contact-lines">
<li>${icon("pin")}<address>${SITE.address.street}<br>${SITE.address.city}, ${SITE.address.region} ${SITE.address.zip}</address></li>
<li>${icon("phone")}<a href="tel:${SITE.phoneE164}">${SITE.phone}</a></li>
<li>${icon("mail")}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
<li>${icon("clock")}<span>Mon to Thu 8:30am to 5:00pm<br>Fri 8:30am to 1:00pm<br>${SITE.seasonHours}</span></li>
</ul>
</div></section>
<section class="section tint"><div class="wrap">
<div class="section-head"><h2>${esc(d.expect.h2)}</h2></div>
<ol class="trail">${d.expect.items.map((it) => `<li><h3>${hd(it.title)}</h3><p>${inline(it.text)}</p></li>`).join("")}</ol>
</div></section>`;
  add("/contact/", layout({ urlPath: "/contact/", title: d.title, description: d.metaDescription, body, crumbs, graph: [{ "@type": "ContactPage", url: abs("/contact/"), about: { "@id": BIZ_ID } }] }));
}

const fmtDate = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
function wordCount(post) {
  const txt = post.body.map((b) => b.p || b.h2 || b.h3 || (b.ul || b.ol || []).join(" ")).join(" ");
  return txt.split(/\s+/).length;
}
function renderBlog() {
  const d = readJSON("pages/blog.json");
  const posts = BLOG_POSTS.filter((s) => exists(`blog/${s}.json`)).map((s) => readJSON(`blog/${s}.json`)).sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  const crumbs = [{ name: "Home", href: "/" }, { name: "Blog" }];
  const body = `
<section class="hero hero-page hero-contact"><div class="wrap"><div class="hero-copy"><h1>${esc(d.h1)}</h1><p class="lead">${inline(d.heroLead)}</p></div></div>${RIDGE}</section>
<section class="section"><div class="wrap">
<ul class="post-list">${posts.map((p) => `<li><article>
<p class="post-meta"><time datetime="${p.datePublished}">${fmtDate(p.datePublished)}</time> · ${Math.max(1, Math.round(wordCount(p) / 230))} min read</p>
<h2><a href="/${p.slug}/">${esc(p.title.replace(/\s*\|.*$/, ""))}</a></h2>
<p>${inline(p.excerpt)}</p>
<a class="text-link" href="/${p.slug}/" aria-label="Read: ${esc(p.h1)}">Read the post ${icon("arrow", "icon icon-sm")}</a>
</article></li>`).join("")}</ul>
</div></section>`;
  add("/blog/", layout({ urlPath: "/blog/", title: d.title, description: d.metaDescription, body, crumbs, graph: [{ "@type": "Blog", url: abs("/blog/"), name: d.h1, publisher: { "@id": BIZ_ID } }] }));
  for (const p of posts) renderPost(p, posts);
}
function blockHTML(b) {
  if (b.h2) return `<h2 id="${b.h2.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}">${esc(b.h2)}</h2>`;
  if (b.h3) return `<h3>${hd(b.h3)}</h3>`;
  if (b.p) return `<p>${inline(b.p)}</p>`;
  if (b.ul) return `<ul>${b.ul.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`;
  if (b.ol) return `<ol>${b.ol.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`;
  return "";
}
function renderPost(p, all) {
  const url = `/${p.slug}/`;
  const crumbs = [{ name: "Home", href: "/" }, { name: "Blog", href: "/blog/" }, { name: p.h1 }];
  const toc = p.body.filter((b) => b.h2);
  const others = all.filter((x) => x.slug !== p.slug);
  const body = `
<article class="post">
<header class="post-head"><div class="wrap post-grid post-head-grid"><div class="post-head-copy">
<h1>${esc(p.h1)}</h1>
<p class="post-meta">By <a href="/about/">Ingrid Halvorsen, EA</a> · <time datetime="${p.datePublished}">${fmtDate(p.datePublished)}</time> · ${Math.max(1, Math.round(wordCount(p) / 230))} min read</p>
</div></div></header>
<div class="wrap post-grid">
<nav class="toc" aria-label="On this page"><details class="toc-d"><summary class="toc-h">On this page</summary><ol>${toc.map((b) => `<li><a href="#${b.h2.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}">${esc(b.h2)}</a></li>`).join("")}</ol></details></nav>
<div class="post-body prose">
${p.body.map(blockHTML).join("\n")}
${p.faq ? `<h2 id="faq">${esc(p.faq.h2)}</h2>${p.faq.items.map((f) => `<h3>${hd(f.q)}</h3><p>${inline(f.a)}</p>`).join("")}` : ""}
${p.sources?.length ? `<h2 id="sources">Sources</h2><ul class="sources">${p.sources.map((s) => `<li><a href="${s.url}" rel="noopener">${esc(s.label)}</a></li>`).join("")}</ul>` : ""}
<div class="author-box">${photo("ingrid", { sizes: "96px", cls: "author-photo", alt: "Ingrid Halvorsen" })}<div><p><strong>Ingrid Halvorsen, EA</strong></p><p><a href="/about/">About the author</a></p></div></div>
</div>
</div>
</article>
<nav class="section tint more-posts" aria-label="More from the blog"><div class="wrap">
<p class="more-h">More from the blog</p>
<ul class="post-list post-list-2">${others.map((o) => `<li><a href="/${o.slug}/"><time datetime="${o.datePublished}">${fmtDate(o.datePublished)}</time><span>${esc(o.h1)}</span></a></li>`).join("")}</ul>
</div></nav>`;
  add(url, layout({
    urlPath: url, title: p.title, description: p.metaDescription, body, crumbs, ogType: "article",
    graph: [{
      "@type": "BlogPosting", headline: p.h1, description: p.metaDescription, datePublished: p.datePublished, dateModified: p.dateModified || p.datePublished,
      url: abs(url), mainEntityOfPage: abs(url), image: SITE.ogImage, inLanguage: "en-US",
      author: { "@type": "Person", "@id": PERSON_ID, name: "Ingrid Halvorsen", url: abs("/about/") }, publisher: { "@id": BIZ_ID },
    }, personNode()],
  }));
}

function renderPrivacy() {
  const d = readJSON("pages/privacy.json");
  const crumbs = [{ name: "Home", href: "/" }, { name: "Privacy Policy" }];
  const body = `<section class="section"><div class="wrap narrow prose">
<h1>${esc(d.h1)}</h1><p class="post-meta">Updated <time datetime="${d.updated}">${fmtDate(d.updated)}</time></p>
${d.sections.map((s) => `<h2>${esc(s.h2)}</h2>${paras(s.paragraphs)}`).join("")}
</div></section>`;
  add("/privacy-policy/", layout({ urlPath: "/privacy-policy/", title: d.title, description: d.metaDescription, body, crumbs }));
}

function render404() {
  const d = readJSON("pages/not-found.json");
  const body = `<section class="hero hero-page hero-contact"><div class="wrap"><div class="hero-copy"><h1>${esc(d.h1)}</h1><p class="lead">${inline(d.text)}</p>
<div class="actions"><a class="btn btn-primary btn-lg" href="/">Back to the home page</a><a class="btn btn-ghost btn-lg" href="/service-areas/">Find your town</a></div></div></div>${RIDGE}</section>`;
  pages.push({ urlPath: "/404.html", file: "404.html", html: layout({ urlPath: "/404.html", title: d.title, description: d.text, body, noindex: true }), noindex: true });
}

// ---------- assets ----------
const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#183F30"/><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><path d="M8 48 L24 20 L32 33" stroke="#E9DFC9"/><path d="M28 48 L36 38 L41 42 L48 28 L52 32 L58 16" stroke="#D8935A"/></g></svg>`;
const LOGO_FILE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64"><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"><path d="M4 56 L32 14 L46 34" stroke="#183F30"/><path d="M38 56 L52 40 L61 47 L75 23 L83 31 L96 8" stroke="#B8733D"/><path d="M4 56 H96" stroke="#183F30"/></g><text x="108" y="38" font-family="Libre Caslon Display, Georgia, serif" font-size="32" letter-spacing="3" fill="#183F30">HALVORSEN</text><text x="109" y="56" font-family="Source Sans 3, Arial, sans-serif" font-size="12" letter-spacing="2.4" fill="#3B5B7A">TAX &amp; BOOKKEEPING</text></svg>`;

// ---------- run ----------
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, "assets"), { recursive: true });
const tryRender = (label, fn) => { try { fn(); } catch (e) { console.warn(`skip ${label}: ${e.message}`); } };
tryRender("home", renderHome);
for (const s of SERVICES) tryRender(s.slug, () => renderService(s.slug));
for (const c of CITIES) tryRender(c.slug, () => renderCity(c.slug));
tryRender("service-areas", renderHub);
tryRender("about", renderAbout);
tryRender("contact", renderContact);
tryRender("blog", renderBlog);
tryRender("privacy", renderPrivacy);
tryRender("404", render404);

for (const p of pages) {
  const out = p.file ? path.join(DIST, p.file) : path.join(DIST, p.urlPath, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, p.html);
}
fs.copyFileSync(path.join(ROOT, "src/styles.css"), path.join(DIST, "assets/styles.css"));
fs.copyFileSync(path.join(ROOT, "src/site.js"), path.join(DIST, "assets/site.js"));
fs.copyFileSync(path.join(ROOT, "src/share.png"), path.join(DIST, "assets/share.png"));
fs.writeFileSync(path.join(DIST, "assets/favicon.svg"), FAVICON);
fs.writeFileSync(path.join(DIST, "assets/logo.svg"), LOGO_FILE);
const indexable = pages.filter((p) => !p.noindex);
fs.writeFileSync(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `<url><loc>${abs(p.urlPath)}</loc><lastmod>${BUILD_DATE}</lastmod></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(DIST, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages into dist/`);
