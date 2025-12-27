/**
 * Sitemap Generator for URBAN PROJET 77
 * Generates sitemap.xml from built pages in out/ directory
 */

import { readdirSync, writeFileSync, existsSync, statSync } from 'fs';
import { join, relative } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const SITE_URL = 'https://urbanprojet77.com';
const OUT_DIR = join(__dirname, '..', 'out');
const PUBLIC_DIR = join(__dirname, '..', 'public');

const pages = [];

/**
 * Recursively find all HTML files
 */
function crawlDirectory(dir, baseDir = dir) {
  if (!existsSync(dir)) return;

  const files = readdirSync(dir, { withFileTypes: true });

  for (const file of files) {
    const fullPath = join(dir, file.name);

    if (file.isDirectory()) {
      // Skip _next directory (Next.js internals)
      if (file.name !== '_next') {
        crawlDirectory(fullPath, baseDir);
      }
    } else if (file.name === 'index.html') {
      // Get the relative path and convert to URL
      const relativePath = relative(baseDir, dir);
      const url = relativePath === '' ? '/' : `/${relativePath}/`;

      // Get last modified date
      const stats = statSync(fullPath);
      const lastmod = stats.mtime.toISOString().split('T')[0];

      // Determine priority based on path depth
      const depth = relativePath.split('/').filter(Boolean).length;
      let priority = '1.0';
      if (depth === 0) priority = '1.0';
      else if (depth === 1) priority = '0.8';
      else priority = '0.6';

      // Determine change frequency
      let changefreq = 'monthly';
      if (relativePath === '') changefreq = 'weekly';
      else if (relativePath.includes('contact')) changefreq = 'yearly';
      else if (relativePath.includes('mentions') || relativePath.includes('politique')) changefreq = 'yearly';

      pages.push({
        url: `${SITE_URL}${url}`,
        lastmod,
        changefreq,
        priority
      });
    }
  }
}

/**
 * Generate XML sitemap
 */
function generateSitemap() {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  for (const page of pages) {
    xml += '  <url>\n';
    xml += `    <loc>${page.url}</loc>\n`;
    xml += `    <lastmod>${page.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += '  </url>\n';
  }

  xml += '</urlset>\n';
  return xml;
}

/**
 * Main function
 */
function main() {
  console.log('\n🗺️  Generating sitemap...\n');

  // Check if out/ directory exists
  if (!existsSync(OUT_DIR)) {
    console.log('⚠️  Build directory not found. Run "npm run build" first.');
    console.log('   Generating sitemap to public/ for next build...\n');

    // Generate a basic sitemap for public/ if out/ doesn't exist
    const basicPages = [
      { url: `${SITE_URL}/`, lastmod: new Date().toISOString().split('T')[0], changefreq: 'weekly', priority: '1.0' },
      { url: `${SITE_URL}/contact/`, lastmod: new Date().toISOString().split('T')[0], changefreq: 'yearly', priority: '0.8' },
      { url: `${SITE_URL}/amenagements-paysagers-vrd/`, lastmod: new Date().toISOString().split('T')[0], changefreq: 'monthly', priority: '0.8' },
      { url: `${SITE_URL}/conception-maisons/`, lastmod: new Date().toISOString().split('T')[0], changefreq: 'monthly', priority: '0.8' },
      { url: `${SITE_URL}/mentions-legales/`, lastmod: new Date().toISOString().split('T')[0], changefreq: 'yearly', priority: '0.3' },
      { url: `${SITE_URL}/politique-confidentialite/`, lastmod: new Date().toISOString().split('T')[0], changefreq: 'yearly', priority: '0.3' },
    ];

    pages.push(...basicPages);
  } else {
    // Crawl the out/ directory
    crawlDirectory(OUT_DIR);
  }

  // Sort pages by priority (highest first)
  pages.sort((a, b) => parseFloat(b.priority) - parseFloat(a.priority));

  // Generate XML
  const sitemap = generateSitemap();

  // Write to public/ directory (for next build)
  const publicSitemapPath = join(PUBLIC_DIR, 'sitemap.xml');
  writeFileSync(publicSitemapPath, sitemap);
  console.log(`✅ Sitemap written to: public/sitemap.xml`);

  // Also write to out/ directory if it exists (for current deploy)
  if (existsSync(OUT_DIR)) {
    const outSitemapPath = join(OUT_DIR, 'sitemap.xml');
    writeFileSync(outSitemapPath, sitemap);
    console.log(`✅ Sitemap written to: out/sitemap.xml`);
  }

  console.log(`\n📊 Total pages: ${pages.length}\n`);

  // List pages
  console.log('Pages included:');
  pages.forEach(page => {
    console.log(`   ${page.url} (priority: ${page.priority})`);
  });
  console.log('');
}

// Run
main();
