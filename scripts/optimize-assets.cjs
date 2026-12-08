const sharp = require('../node_modules/.pnpm/sharp@0.35.6_@types+node@22.20.7/node_modules/sharp');
const { mkdirSync } = require('node:fs');
const { join } = require('node:path');

const source = 'C:/Users/LENOVO/AppData/Local/Temp';
const target = join(__dirname, '..', 'public', 'images');
mkdirSync(target, { recursive: true });

// Resize and encode only. No retouching, generated edits, or changes to artwork or logos.
const assets = [
  ['e8988dcc-9e1b-473e-9591-092eebc7607d.jpg', 'hero-portrait.webp', 1200],
  ['cec1ea2d-f0b5-4155-9176-96f14c14309d.webp', 'about-garden.webp', 1200],
  ['94ea3af9-5920-4c42-a54b-14c919af9c10.png', 'music-sunset.webp', 1200],
  ['64360b8b-c1c5-4f5b-9fe3-d0acbf2eccec.webp', 'live-performance.webp', 1200],
  ['0a94a33f-5357-473c-9817-9795748d1031.webp', 'bytecode-social-refund.webp', 900],
  ['26d810ef-3ff6-44f5-b088-809e4247586b.webp', 'bytecode-social-fathers-day.webp', 700],
  ['a3769c40-a959-4656-92ff-180eeef00579.webp', 'bytecode-website.webp', 1500],
  ['52011b43-cafe-4c2f-8122-6f45ec6e3cec.webp', 'bytecode-content.webp', 1200],
  ['87cb9fa7-2a0f-42e2-a6a4-6c1249bcebdc.webp', 'halkhabar-jobs.webp', 1500],
  ['e25e298b-55f3-4bdf-bfdf-f1e8f97606eb.webp', 'boundless-cms.webp', 132],
];

(async () => {
  for (const [input, output, width] of assets) {
    const path = join(source, `codex-clipboard-${input}`);
    const result = await sharp(path).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 85, effort: 6 }).toFile(join(target, output));
    console.log(`${output}: ${result.width}x${result.height}, ${Math.round(result.size / 1024)} KB`);
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
