// Post-build: writes one static HTML file per route so crawlers get the right
// <title>, description, canonical, semantic <main id="main-content"> copy, and
// structured data without having to execute JavaScript first.
//
// Output: dist/<path>.html (Cloudflare Pages serves /packages/x from packages/x.html
// with no trailing-slash redirect) and dist/sitemap.xml built from the same routes.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DESTINATIONS } from '../src/data/travelData.js';
import { MEGA_MENUS, FLAT_LINKS, OVERFLOW_LINKS, FOOTER_ONLY_LINKS } from '../src/data/siteMenu.js';
import { PAGE_CONTENT } from '../src/data/pageContent.js';
import {
  ALL_ROUTES,
  BASE_URL,
  SITE_NAME,
  destinationPlans,
  packagePath,
  packageSEO,
  tripFacts,
} from '../src/data/seo.js';

// Copy taken from AboutUsPage.jsx so the static /about HTML matches what React renders.
const ABOUT_LEAD = 'Founded in 2009 and headquartered in Kochi, Kerala, India, Blue Spice Holidays crafts personalised travel experiences and strong ground support for families, couples and corporate travellers across India and the world.';
const ABOUT_STORY = 'Blue Spice Holidays was established in 2009 in Kochi, Kerala, with a clear mission: to move beyond standard itineraries and offer genuinely enriching travel experiences. We are a fully registered travel operator based out of Kochi.';
const ADDRESS = 'Shreeji, Temple Road, Kadavanthra, Kochi, Kerala 682020';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
// Idempotency guard: strip any prior prerendered #root content or injected route tags
const rawShell = readFileSync(join(dist, 'index.html'), 'utf8')
  .replace(/<div id="root">[\s\S]*?<\/div>\s*(?=<!-- Google Translate|<script)/, '<div id="root"></div>\n    ')
  .replace(/\s*<link rel="canonical" href="[^"]*" \/>/g, '')
  .replace(/\s*<meta property="og:url" content="[^"]*" \/>/g, '')
  .replace(/\s*<!-- route-jsonld -->[\s\S]*?<!-- \/route-jsonld -->/g, '');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const urlFor = (path) => `${BASE_URL}${path === '/' ? '' : path}`;

function setMetaContent(html, attr, name, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${name}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`index.html is missing <meta ${attr}="${name}">`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function jsonLd(obj) {
  return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
}

function packageBody(dest) {
  const seo = packageSEO(dest);
  const plans = destinationPlans(dest);
  const parts = [
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/packages">Tour Packages</a> / ${esc(dest.name)}</nav>`,
    `<h1>${esc(seo.h1)}</h1>`,
    `<p>${esc(dest.tagline)}</p>`,
  ];
  const facts = tripFacts(dest, plans[0]);
  if (facts.length) {
    parts.push('<h2>Trip details</h2><dl>' + facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('') + '</dl>');
  }
  for (const plan of plans) {
    parts.push(`<h2>${esc(plans.length > 1 ? plan.name : `${dest.name} day-by-day itinerary`)}</h2>`);
    parts.push(
      '<ol>' +
        plan.itinerary
          .map((d) => `<li><h3>Day ${d.day}: ${esc(d.title)}</h3><p>${esc(d.detail).replace(/\n/g, '<br>')}</p></li>`)
          .join('') +
        '</ol>'
    );
  }
  parts.push(
    `<p>Every itinerary is customised. Call or WhatsApp <a href="https://wa.me/919388599000">+91 93885 99000</a> or <a href="/custom-itinerary">send an enquiry</a>.</p>`
  );
  const others = DESTINATIONS.filter((d) => d.id !== dest.id)
    .map((d) => `<li><a href="${packagePath(d)}">${esc(d.name)} Tour Packages</a></li>`)
    .join('');
  parts.push(`<h2>More tour packages</h2><ul>${others}</ul>`);
  return `<main id="main-content">${parts.join('')}</main>`;
}

function packageSchema(dest) {
  const seo = packageSEO(dest);
  const plans = destinationPlans(dest);
  const url = urlFor(seo.path);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: seo.h1,
      description: seo.description,
      url,
      ...(dest.image ? { image: `${BASE_URL}${dest.image}` } : {}),
      touristType: dest.categories,
      provider: { '@id': `${BASE_URL}/#organization` },
      itinerary: {
        '@type': 'ItemList',
        itemListElement: (plans[0]?.itinerary || []).map((d, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `Day ${d.day}: ${d.title}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: 'Tour Packages', item: `${BASE_URL}/packages` },
        { '@type': 'ListItem', position: 3, name: dest.name, item: url },
      ],
    },
  ];
}

function hubBody() {
  const items = DESTINATIONS.map((d) => `<li><a href="${packagePath(d)}">${esc(d.name)} Tour Packages</a>: ${esc(d.tagline)}</li>`).join('');
  return `<main id="main-content"><h1>Tour Packages</h1><p>Day-by-day itineraries across India and abroad, each one customised by our team in Kochi.</p><ul>${items}</ul></main>`;
}

function homeBody() {
  const holidayLinks = MEGA_MENUS.find((m) => m.id === 'holidays').children
    .map((c) => `<li><a href="${c.path}">${esc(c.label)}</a></li>`)
    .join('');
  const serviceLinks = MEGA_MENUS.find((m) => m.id === 'services').children
    .map((c) => `<li><a href="${c.path}">${esc(c.label)}</a></li>`)
    .join('');
  const pkgLinks = DESTINATIONS.slice(0, 10)
    .map((d) => `<li><a href="${packagePath(d)}">${esc(d.name)} Tour Packages</a>: ${esc(d.tagline)}</li>`)
    .join('');
  return (
    `<main id="main-content">` +
    `<h1>Top rated travel agency in Kochi · Since 2009</h1>` +
    `<p>Blue Spice Holidays is a 5-star rated travel agency based in Kochi, Kerala, planning micro-level customised domestic India and international journeys since 2009. Every trip includes verified 3-star to 5-star stays, private transfers, and 24/7 on-ground coordination.</p>` +
    `<h2>Featured Tour Packages</h2><ul>${pkgLinks}</ul>` +
    `<h2>Holiday Categories</h2><ul>${holidayLinks}</ul>` +
    `<h2>Travel Services</h2><ul>${serviceLinks}</ul>` +
    `<h2>Plan Your Trip</h2><p>Visit us at ${ADDRESS}. Call or WhatsApp <a href="tel:+919388599000">+91 93885 99000</a>, <a href="/custom-itinerary">plan a custom itinerary</a>, read <a href="/about">about Blue Spice Holidays</a>, or <a href="/contact">contact our Kochi team</a>.</p>` +
    `</main>`
  );
}

function categoryContentFor(path) {
  const [, group, slug] = path.split('/');
  if (!slug || !PAGE_CONTENT[group]) return null;
  return PAGE_CONTENT[group][slug] || null;
}

function staticRouteBody(route) {
  if (route.path === '/') return homeBody();
  if (route.path === '/packages') return hubBody();

  const heading = route.title.split('|')[0].trim();
  const content = categoryContentFor(route.path);
  const parts = [`<nav aria-label="Breadcrumb"><a href="/">Home</a> / ${esc(heading)}</nav>`];

  if (route.path === '/about') {
    parts.push('<h1>About Blue Spice Holidays</h1>');
    parts.push(`<p>${esc(ABOUT_LEAD)}</p>`);
    parts.push(`<p>${esc(ABOUT_STORY)}</p>`);
  } else if (content) {
    parts.push(`<h1>${esc(content.title)}</h1>`);
    parts.push(`<p>${esc(content.lead)}</p>`);
    if (content.highlights?.length) {
      parts.push(`<h2>Key Highlights</h2><ul>${content.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`);
    }
  } else {
    parts.push(`<h1>${esc(heading)}</h1>`);
    parts.push(`<p>${esc(route.description)}</p>`);
  }

  const menu = MEGA_MENUS.find((m) => `/${m.id}` === route.path);
  if (menu) {
    parts.push(`<h2>Explore ${esc(menu.label)}</h2><ul>${menu.children.map((c) => `<li><a href="${c.path}">${esc(c.label)}</a></li>`).join('')}</ul>`);
  } else if (route.path === '/holidays/domestic') {
    const domestic = DESTINATIONS.filter((d) => d.region === 'domestic' || ['kerala', 'rajasthan', 'kashmir', 'manali', 'gangtok', 'andaman', 'taj-mahal', 'odisha', 'meghalaya', 'tamil-nadu', 'karnataka'].includes(d.id));
    parts.push(`<h2>Domestic Packages</h2><ul>${domestic.map((d) => `<li><a href="${packagePath(d)}">${esc(d.name)} Tour Packages</a></li>`).join('')}</ul>`);
  } else if (route.path === '/holidays/international') {
    const intl = DESTINATIONS.filter((d) => ['dubai', 'thailand', 'maldives', 'bali', 'singapore', 'vietnam', 'sri-lanka', 'nepal', 'bhutan'].includes(d.id));
    parts.push(`<h2>International Packages</h2><ul>${intl.map((d) => `<li><a href="${packagePath(d)}">${esc(d.name)} Tour Packages</a></li>`).join('')}</ul>`);
  }

  const quickNav = [
    ...FLAT_LINKS,
    ...OVERFLOW_LINKS,
    ...FOOTER_ONLY_LINKS,
    { label: 'All Tour Packages', path: '/packages' },
    { label: 'Custom Itinerary', path: '/custom-itinerary' },
  ]
    .filter((l) => l.path !== route.path)
    .slice(0, 6)
    .map((l) => `<li><a href="${l.path}">${esc(l.label)}</a></li>`)
    .join('');

  parts.push(
    `<p>Planned by Blue Spice Holidays, ${ADDRESS}. Call or WhatsApp <a href="tel:+919388599000">+91 93885 99000</a> or <a href="/custom-itinerary">request a custom itinerary</a>.</p>` +
    `<h2>Explore More</h2><ul>${quickNav}</ul>`
  );

  return `<main id="main-content">${parts.join('')}</main>`;
}

const destByPath = Object.fromEntries(DESTINATIONS.map((d) => [packagePath(d), d]));
let written = 0;

for (const route of ALL_ROUTES) {
  const url = urlFor(route.path);
  let html = rawShell.replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`);
  html = setMetaContent(html, 'name', 'description', route.description);
  html = setMetaContent(html, 'property', 'og:title', route.title);
  html = setMetaContent(html, 'property', 'og:description', route.description);
  html = setMetaContent(html, 'name', 'twitter:title', route.title);
  html = setMetaContent(html, 'name', 'twitter:description', route.description);

  let head = `<link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />`;
  let body = '';
  const dest = destByPath[route.path];
  if (dest) {
    head += '\n    <!-- route-jsonld -->\n    ' + packageSchema(dest).map(jsonLd).join('\n    ') + '\n    <!-- /route-jsonld -->';
    body = packageBody(dest);
  } else {
    body = staticRouteBody(route);
  }
  html = html.replace('</head>', `    ${head}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  const out = route.path === '/' ? join(dist, 'index.html') : join(dist, `${route.path.slice(1)}.html`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  written++;
}

const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  ALL_ROUTES.map((r) => `  <url><loc>${urlFor(r.path)}</loc></url>`).join('\n') +
  '\n</urlset>\n';
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

console.log(`prerender-seo: ${written} route files, sitemap with ${ALL_ROUTES.length} URLs (${SITE_NAME})`);
