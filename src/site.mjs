// Facts from the client questionnaire. Single source of truth for NAP, hours, cities and schema.
export const SITE = {
  url: "https://halvorsentax.example",
  name: "Halvorsen Tax & Bookkeeping",
  shortName: "Halvorsen",
  legalName: "Halvorsen Tax & Bookkeeping, LLC",
  phone: "(970) 555-0142",
  phoneE164: "+19705550142",
  email: "hello@halvorsentax.example",
  founded: "2014",
  address: { street: "418 Larkspur Lane, Suite 200", city: "Fort Collins", region: "CO", zip: "80525" },
  // Approximate south Fort Collins point for the 80525 ZIP (sample business, fictional street).
  geo: { lat: 40.5262, lng: -105.0577 },
  hours: [
    { days: "Mon to Thu", time: "8:30am to 5:00pm" },
    { days: "Friday", time: "8:30am to 1:00pm" },
    { days: "Sunday", time: "Closed" },
  ],
  seasonHours: "Feb 1 to Apr 15: weekdays until 7pm, Saturdays 9am to 1pm",
  reviewUrl: "https://g.page/r/halvorsentax-sample/review",
  social: {
    facebook: "https://facebook.com/halvorsentax.sample",
    linkedin: "https://linkedin.com/company/halvorsentax-sample",
    instagram: "https://instagram.com/halvorsentax.sample",
  },
  ogImage:
    "https://images.unsplash.com/photo-1770058428154-9eee8a6a1fbb?w=1200&h=630&q=80&auto=format&fit=crop&crop=faces,top",
};

export const SERVICES = [
  { slug: "bookkeeping", name: "Bookkeeping", short: "Monthly books in QuickBooks Online or Xero" },
  { slug: "tax-preparation", name: "Tax Preparation", short: "Business and personal returns, Colorado included" },
  { slug: "payroll", name: "Payroll", short: "Gusto payroll and filings for 1 to 50 people" },
  { slug: "irs-tax-resolution", name: "IRS Tax Resolution", short: "Letters, back returns, payment plans" },
];

// lat/lng are town centers (approximate). County is the primary county.
export const CITIES = [
  { slug: "loveland", name: "Loveland", county: "Larimer", lat: 40.3978, lng: -105.0750 },
  { slug: "windsor", name: "Windsor", county: "Weld", lat: 40.4775, lng: -104.9014 },
  { slug: "greeley", name: "Greeley", county: "Weld", lat: 40.4233, lng: -104.7091 },
  { slug: "wellington", name: "Wellington", county: "Larimer", lat: 40.7039, lng: -105.0086 },
  { slug: "timnath", name: "Timnath", county: "Larimer", lat: 40.5294, lng: -104.9858 },
  { slug: "berthoud", name: "Berthoud", county: "Larimer", lat: 40.3083, lng: -105.0811 },
  { slug: "johnstown", name: "Johnstown", county: "Weld", lat: 40.3369, lng: -104.9122 },
  { slug: "estes-park", name: "Estes Park", county: "Larimer", lat: 40.3772, lng: -105.5217 },
  { slug: "longmont", name: "Longmont", county: "Boulder", lat: 40.1672, lng: -105.1019 },
  { slug: "evans", name: "Evans", county: "Weld", lat: 40.3764, lng: -104.6922 },
  { slug: "severance", name: "Severance", county: "Weld", lat: 40.5242, lng: -104.8511 },
  { slug: "milliken", name: "Milliken", county: "Weld", lat: 40.3294, lng: -104.8553 },
  { slug: "eaton", name: "Eaton", county: "Weld", lat: 40.5303, lng: -104.7116 },
  { slug: "mead", name: "Mead", county: "Weld", lat: 40.2333, lng: -104.9986 },
  { slug: "firestone", name: "Firestone", county: "Weld", lat: 40.1125, lng: -104.9367 },
  { slug: "frederick", name: "Frederick", county: "Weld", lat: 40.0992, lng: -104.9372 },
  { slug: "laporte", name: "Laporte", county: "Larimer", lat: 40.6264, lng: -105.1392 },
  { slug: "bellvue", name: "Bellvue", county: "Larimer", lat: 40.6261, lng: -105.1714 },
  { slug: "ault", name: "Ault", county: "Weld", lat: 40.5822, lng: -104.7319 },
  { slug: "lyons", name: "Lyons", county: "Boulder", lat: 40.2247, lng: -105.2714 },
];
export const FORT_COLLINS = { name: "Fort Collins", lat: 40.5853, lng: -105.0844 };

export const citySlug = (slug) => `bookkeeping-${slug}-co`;
export const cityBySlug = Object.fromEntries(CITIES.map((c) => [c.slug, c]));

// Straight-line miles from the office.
export function milesFromOffice(c) {
  const R = 3958.8, toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(c.lat - SITE.geo.lat), dLng = toRad(c.lng - SITE.geo.lng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(SITE.geo.lat)) * Math.cos(toRad(c.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(a)));
}

// Each testimonial appears on exactly one page.
export const TESTIMONIALS = {
  dan: { quote: "We were 14 months behind on our books when we found Ingrid. She had us caught up in six weeks and found deductions our old preparer missed.", name: "Dan R.", role: "HVAC company owner, Loveland", page: "city:loveland" },
  tasha: { quote: "Priya made switching our payroll painless. Our crew didn’t miss a single paycheck during the move.", name: "Tasha M.", role: "Restaurant owner, Fort Collins", page: "home" },
  kevin: { quote: "I got a scary letter from the IRS and Ingrid handled the whole thing. I never had to call them once.", name: "Kevin L.", role: "Real estate agent, Windsor", page: "home" },
  elena: { quote: "Marcus explains our numbers in plain English. For the first time I actually understand my P&L.", name: "Elena G.", role: "Salon owner, Greeley", page: "city:greeley" },
  josh: { quote: "They answer emails fast, even in April. That alone was worth switching.", name: "Josh and Amy P.", role: "Brewery owners, Fort Collins", page: "home" },
  luis: { quote: "Hablar con Marcus en español hizo todo mucho más fácil para mi familia.", name: "Luis S.", role: "Landscaping company owner, Evans", page: "city:evans", lang: "es", translation: "Talking with Marcus in Spanish made everything much easier for my family." },
};
export const testimonialsFor = (page) => Object.values(TESTIMONIALS).filter((t) => t.page === page);

export const BLOG_POSTS = [
  "bookkeeping-mistakes-northern-colorado-contractors",
  "irs-cp2000-notice-fort-collins",
  "colorado-famli-small-employers",
];
