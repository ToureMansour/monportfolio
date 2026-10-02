/**
 * Génère des images de remplacement (SVG) dans public/images/placeholders.
 * Elles respectent la charte monochrome + accent terracotta du site.
 * Remplacez-les par vos vraies photos : gardez les mêmes noms de fichiers.
 *
 *   node scripts/generate-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'public/images/placeholders');
mkdirSync(outDir, { recursive: true });

const ACCENT = '#A65D37';
const INK = '#1a1a1a';

/** Palette de dégradés, du plus froid/neutre au plus chaud. */
const GRADIENTS = [
  ['#2a2a2a', '#111111'],
  ['#3a3a3a', '#161616'],
  ['#26262c', '#0e0e11'],
  ['#33302e', '#141312'],
  ['#22262a', '#0d0f11'],
  ['#3d3128', '#171310'],
  ['#1f2124', '#0b0c0d'],
  ['#2e2b2b', '#121111'],
];

/** Motifs géométriques sobres, dessinés en SVG pur (aucune dépendance). */
const PATTERNS = {
  arcs: (c) => `
    <g fill="none" stroke="${c}" stroke-width="1.25" opacity=".22">
      <circle cx="300" cy="240" r="70"/><circle cx="300" cy="240" r="130"/>
      <circle cx="300" cy="240" r="190"/><circle cx="300" cy="240" r="250"/>
    </g>`,
  grid: (c) => `
    <g stroke="${c}" stroke-width="1" opacity=".18">
      ${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="480"/>`).join('')}
      ${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${i * 50}" x2="600" y2="${i * 50}"/>`).join('')}
    </g>`,
  diag: (c) => `
    <g stroke="${c}" stroke-width="1.5" opacity=".2">
      ${Array.from({ length: 16 }, (_, i) => `<line x1="${-200 + i * 70}" y1="480" x2="${100 + i * 70}" y2="0"/>`).join('')}
    </g>`,
  hex: (c) => {
    const hex = (cx, cy, r) => {
      const p = Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 180) * (60 * i - 30);
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${p}" fill="none" stroke="${c}" stroke-width="1.25" opacity=".2"/>`;
    };
    return hex(300, 240, 110) + hex(300, 240, 80) + hex(190, 180, 60) + hex(410, 300, 60);
  },
  dots: (c) => `
    <g fill="${c}" opacity=".22">
      ${Array.from({ length: 10 * 14 }, (_, i) => {
        const x = (i % 10) * 60 + 30;
        const y = Math.floor(i / 10) * 35 + 18;
        return `<circle cx="${x}" cy="${y}" r="2.2"/>`;
      }).join('')}
    </g>`,
  wave: (c) => `
    <g fill="none" stroke="${c}" stroke-width="1.5" opacity=".2">
      ${Array.from({ length: 7 }, (_, i) => {
        const y = 60 + i * 60;
        return `<path d="M0 ${y} C 150 ${y - 40}, 450 ${y + 40}, 600 ${y}"/>`;
      }).join('')}
    </g>`,
  blocks: (c) => `
    <g fill="${c}" opacity=".14">
      <rect x="60" y="70" width="180" height="130"/>
      <rect x="270" y="140" width="130" height="180"/>
      <rect x="430" y="90" width="110" height="110"/>
      <rect x="140" y="250" width="140" height="140"/>
      <rect x="330" y="350" width="160" height="90"/>
    </g>`,
};

const PATTERN_KEYS = Object.keys(PATTERNS);

/**
 * @param {string} name     nom du fichier sans extension
 * @param {number} w        largeur
 * @param {number} h        hauteur
 * @param {number} seed     décale le choix du dégradé et du motif
 * @param {boolean} accent  superpose un voile terracotta
 */
function svg(name, w, h, seed, accent = false) {
  const [a, b] = GRADIENTS[seed % GRADIENTS.length];
  const pattern = PATTERNS[PATTERN_KEYS[seed % PATTERN_KEYS.length]]('#ffffff');
  const uid = `${name}-${seed}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
  <defs>
    <linearGradient id="g${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/>
      <stop offset="1" stop-color="${b}"/>
    </linearGradient>
    <radialGradient id="v${uid}" cx="0.7" cy="0.25" r="0.8">
      <stop offset="0" stop-color="${accent ? ACCENT : '#ffffff'}" stop-opacity="${accent ? 0.34 : 0.1}"/>
      <stop offset="1" stop-color="${INK}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g${uid})"/>
  <svg x="0" y="0" width="600" height="480" viewBox="0 0 600 480" preserveAspectRatio="xMidYMid slice" opacity=".9">${pattern}</svg>
  <rect width="${w}" height="${h}" fill="url(#v${uid})"/>
</svg>
`;
}

/** Fichiers générés : nom -> [largeur, hauteur, seed, accent] */
const FILES = {
  'hero-main': [900, 1000, 3, true],
  'hero-side': [700, 900, 5, false],
  'team-lead': [800, 1000, 2, false],
  'team-2': [640, 800, 4, false],
  'team-3': [640, 800, 6, false],
  'team-4': [640, 800, 1, false],
  'team-5': [640, 800, 7, false],
  'team-6': [640, 800, 0, false],
  'about-large': [1000, 780, 6, false],
  'about-2': [700, 560, 1, true],
  'about-3': [700, 560, 7, false],
  'services-a': [820, 620, 2, false],
  'services-b': [820, 620, 5, true],
  'services-c': [820, 620, 4, false],
  'strip-1': [420, 520, 0, false],
  'strip-2': [420, 520, 3, false],
  'strip-3': [420, 520, 6, true],
  'strip-4': [420, 520, 1, false],
  'strip-5': [420, 520, 5, false],
  'strip-6': [420, 520, 2, false],
  'video-poster': [1000, 700, 4, false],
  'faq-large': [820, 900, 5, false],
  'faq-side': [700, 880, 0, true],
  'blog-1': [760, 520, 1, false],
  'blog-2': [760, 520, 4, true],
  'blog-3': [760, 520, 7, false],
  'blog-4': [760, 520, 2, false],
  'blog-5': [760, 520, 5, false],
  'blog-6': [760, 520, 0, false],
  'post-hero': [1000, 680, 3, false],
  'post-inline-1': [860, 560, 6, false],
  'post-inline-2': [860, 560, 1, true],
  'banner': [1600, 700, 4, true],
  'cta-banner': [1600, 700, 2, true],
  'quote-banner': [1600, 620, 5, false],
  'gallery-1': [900, 1100, 0, false],
  'gallery-2': [900, 620, 3, true],
  'gallery-3': [900, 1100, 6, false],
  'gallery-4': [900, 620, 1, false],
  'gallery-5': [900, 1100, 4, false],
  'gallery-6': [900, 620, 7, false],
  'gallery-7': [900, 620, 2, false],
  'gallery-8': [900, 1100, 5, false],
};

let count = 0;
for (const [name, [w, h, seed, accent]] of Object.entries(FILES)) {
  writeFileSync(resolve(outDir, `${name}.svg`), svg(name, w, h, seed, accent), 'utf8');
  count += 1;
}
console.log(`${count} images de remplacement générées dans public/images/placeholders/`);
