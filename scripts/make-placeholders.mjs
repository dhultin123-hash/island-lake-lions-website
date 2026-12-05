// Generates branded placeholder images for photo albums that don't have real photos yet.
// Run: node scripts/make-placeholders.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
const out = new URL('../public/images/gallery/placeholders/', import.meta.url);
mkdirSync(out, { recursive: true });
const items = {
  'corn-fest': ['Corn Fest', ['#00338D', '#0a4fc4'], 3],
  'ice-fishing-derby': ['Ice Fishing Derby', ['#0b3a75', '#5fa8d3'], 3],
  'spaghetti-supper-santa': ['Spaghetti Supper with Santa', ['#7f1d1d', '#00338D'], 2],
  'community-projects': ['Community Projects', ['#00338D', '#7A2E8E'], 2],
  'lionism': ['Lionism', ['#00338D', '#EBB700'], 5],
};
for (const [id, [title, [a, b], n]] of Object.entries(items)) {
  for (let i = 1; i <= n; i++) {
    const angle = (i * 37) % 360;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
<defs><linearGradient id="g" gradientTransform="rotate(${angle} .5 .5)"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
<rect width="1200" height="900" fill="url(#g)"/>
<circle cx="${200 + i * 260}" cy="${180 + i * 90}" r="320" fill="#fff" opacity=".06"/>
<circle cx="${1000 - i * 140}" cy="${760 - i * 60}" r="220" fill="#EBB700" opacity=".12"/>
<g transform="translate(600 400)" fill="none" stroke="#EBB700" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
<rect x="-90" y="-60" width="180" height="130" rx="18"/><circle cx="0" cy="5" r="38"/><path d="M-40 -60l18 -26h44l18 26"/></g>
<text x="600" y="560" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-size="54" font-weight="800" fill="#fff">${title}</text>
<text x="600" y="620" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="28" fill="#fff" opacity=".75">Photo coming soon</text>
</svg>`;
    writeFileSync(new URL(`${id}-${i}.svg`, out), svg);
  }
}
console.log('done');
