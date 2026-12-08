// Generates print-ready QR codes of the portfolio URL into public/qr/.
// Run: npm run qr   (re-run if the site URL in astro.config.mjs changes)
import QRCode from 'qrcode';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const config = readFileSync(new URL('../astro.config.mjs', import.meta.url), 'utf8');
const site = config.match(/site:\s*['"]([^'"]+)['"]/)?.[1];
if (!site) throw new Error('No `site` found in astro.config.mjs');
const url = new URL('/', site).href;

const out = new URL('../public/qr/', import.meta.url);
mkdirSync(out, { recursive: true });
const opts = { errorCorrectionLevel: 'M', margin: 4, color: { dark: '#050506', light: '#ffffff' } };

await QRCode.toFile(new URL('portfolio-qr.png', out).pathname.replace(/^\/([A-Za-z]:)/, '$1'), url, { ...opts, width: 1200 });
writeFileSync(new URL('portfolio-qr.svg', out), await QRCode.toString(url, { ...opts, type: 'svg' }));
console.log(`QR codes for ${url} written to public/qr/`);
