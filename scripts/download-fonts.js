#!/usr/bin/env node
/**
 * Lädt Fonts von Fontsource (jsDelivr) lokal herunter – DSGVO-konform, keine Google Fonts.
 * Ausführung: node scripts/download-fonts.js (aus website/)
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const FONTS_DIR = path.join(__dirname, '..', 'fonts');
const CDN = 'https://cdn.jsdelivr.net/npm';

const fonts = [
  // Inter (Hauptschrift)
  { pkg: '@fontsource/inter@5.0.8', files: ['inter-latin-400-normal.woff2', 'inter-latin-500-normal.woff2', 'inter-latin-600-normal.woff2', 'inter-latin-700-normal.woff2'] },
  // Geist Sans (Mobile Nav, moderne Seiten)
  { pkg: '@fontsource/geist-sans@5.0.3', files: ['geist-sans-latin-400-normal.woff2', 'geist-sans-latin-600-normal.woff2', 'geist-sans-latin-700-normal.woff2'] },
  // DM Sans (warum-datenschutz, funktionsweise, preise)
  { pkg: '@fontsource/dm-sans@5.0.8', files: ['dm-sans-latin-400-normal.woff2', 'dm-sans-latin-500-normal.woff2', 'dm-sans-latin-600-normal.woff2', 'dm-sans-latin-700-normal.woff2'] },
  // Fraunces (Überschriften)
  { pkg: '@fontsource/fraunces@5.0.8', files: ['fraunces-latin-400-normal.woff2', 'fraunces-latin-600-normal.woff2', 'fraunces-latin-700-normal.woff2'] },
  // JetBrains Mono (Technologie-Seite)
  { pkg: '@fontsource/jetbrains-mono@5.0.8', files: ['jetbrains-mono-latin-400-normal.woff2', 'jetbrains-mono-latin-500-normal.woff2', 'jetbrains-mono-latin-600-normal.woff2'] },
];

function download(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 302 || res.statusCode === 301) {
        return download(res.headers.location).then(resolve).catch(reject);
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', reject);
    }).on('error', reject);
  });
}

async function main() {
  fs.mkdirSync(FONTS_DIR, { recursive: true });
  for (const { pkg, files } of fonts) {
    for (const file of files) {
      const url = `${CDN}/${pkg}/files/${file}`;
      const dest = path.join(FONTS_DIR, file);
      try {
        console.log(`Downloading ${file}...`);
        const buf = await download(url);
        fs.writeFileSync(dest, buf);
      } catch (e) {
        console.error(`Failed ${file}:`, e.message);
      }
    }
  }
  console.log('Fonts downloaded to', FONTS_DIR);
}

main();
