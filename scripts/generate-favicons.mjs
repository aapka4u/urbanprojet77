#!/usr/bin/env node

/**
 * Generate favicon files from SVG
 * Run: node scripts/generate-favicons.mjs
 *
 * Requires: npm install sharp (if not already installed)
 */

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');

// SVG content for the favicon
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="64" fill="#2563eb"/>
  <text x="50%" y="45%" dominant-baseline="central" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="200" fill="white">UP</text>
  <text x="50%" y="78%" dominant-baseline="central" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="120" fill="white">77</text>
</svg>`;

async function generateFavicons() {
  console.log('Generating favicons...');

  const svgBuffer = Buffer.from(svgContent);

  // Generate apple-touch-icon (180x180)
  await sharp(svgBuffer)
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('Created: apple-touch-icon.png (180x180)');

  // Generate favicon-32x32.png
  await sharp(svgBuffer)
    .resize(32, 32)
    .png()
    .toFile(path.join(publicDir, 'favicon-32x32.png'));
  console.log('Created: favicon-32x32.png');

  // Generate favicon-16x16.png
  await sharp(svgBuffer)
    .resize(16, 16)
    .png()
    .toFile(path.join(publicDir, 'favicon-16x16.png'));
  console.log('Created: favicon-16x16.png');

  // Generate OG image (1200x630)
  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#1e40af"/>
        <stop offset="100%" style="stop-color:#2563eb"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <text x="600" y="250" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="80" fill="white">URBAN PROJET 77</text>
    <text x="600" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" fill="#93c5fd">Bureau d'étude VRD &amp; Paysagiste</text>
    <text x="600" y="420" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" fill="#bfdbfe">Seine-et-Marne (77) | Chamigny</text>
    <text x="600" y="550" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#60a5fa">urbanprojet77.com</text>
  </svg>`;

  await sharp(Buffer.from(ogSvg))
    .resize(1200, 630)
    .png()
    .toFile(path.join(publicDir, 'og-image.png'));
  console.log('Created: og-image.png (1200x630)');

  // For favicon.ico, we'll create a simple PNG that browsers can use
  // Most modern browsers accept PNG, but for true .ico, use a converter
  await sharp(svgBuffer)
    .resize(48, 48)
    .png()
    .toFile(path.join(publicDir, 'favicon.png'));

  // Copy as .ico (browsers handle PNG with .ico extension)
  fs.copyFileSync(
    path.join(publicDir, 'favicon.png'),
    path.join(publicDir, 'favicon.ico')
  );
  console.log('Created: favicon.ico (48x48)');

  console.log('\\nAll favicons generated successfully!');
  console.log('\\nNote: For a proper multi-size .ico file, use a tool like https://realfavicongenerator.net/');
}

generateFavicons().catch(console.error);
