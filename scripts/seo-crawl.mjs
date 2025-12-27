/**
 * SEO Crawl Script for URBAN PROJET 77
 * Analyzes built pages for SEO issues
 */

import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { JSDOM } from 'jsdom';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const OUT_DIR = join(__dirname, '..', 'out');
const REPORTS_DIR = join(__dirname, '..', '.ai', 'reports');

const results = {
  pages: [],
  errors: [],
  warnings: [],
  passed: [],
  summary: {
    totalPages: 0,
    pagesWithErrors: 0,
    pagesWithWarnings: 0,
    totalErrors: 0,
    totalWarnings: 0
  }
};

/**
 * Analyze a single HTML page for SEO issues
 */
function analyzePage(filePath, relativePath) {
  const pageResult = {
    path: relativePath,
    errors: [],
    warnings: [],
    passed: [],
    meta: {}
  };

  try {
    const html = readFileSync(filePath, 'utf-8');
    const dom = new JSDOM(html);
    const doc = dom.window.document;

    // Check title
    const title = doc.querySelector('title');
    if (!title || !title.textContent.trim()) {
      pageResult.errors.push('Missing <title> tag');
    } else {
      const titleText = title.textContent.trim();
      pageResult.meta.title = titleText;

      if (titleText.length > 60) {
        pageResult.warnings.push(`Title too long (${titleText.length} chars, max 60)`);
      } else if (titleText.length < 30) {
        pageResult.warnings.push(`Title too short (${titleText.length} chars, min 30)`);
      } else {
        pageResult.passed.push(`Title OK (${titleText.length} chars)`);
      }
    }

    // Check meta description
    const desc = doc.querySelector('meta[name="description"]');
    if (!desc || !desc.content || !desc.content.trim()) {
      pageResult.errors.push('Missing meta description');
    } else {
      const descText = desc.content.trim();
      pageResult.meta.description = descText;

      if (descText.length > 160) {
        pageResult.warnings.push(`Description too long (${descText.length} chars, max 160)`);
      } else if (descText.length < 120) {
        pageResult.warnings.push(`Description too short (${descText.length} chars, min 120)`);
      } else {
        pageResult.passed.push(`Description OK (${descText.length} chars)`);
      }
    }

    // Check H1
    const h1s = doc.querySelectorAll('h1');
    if (h1s.length === 0) {
      pageResult.errors.push('Missing H1 tag');
    } else if (h1s.length > 1) {
      pageResult.warnings.push(`Multiple H1 tags found (${h1s.length})`);
    } else {
      pageResult.meta.h1 = h1s[0].textContent.trim();
      pageResult.passed.push('Single H1 tag present');
    }

    // Check canonical
    const canonical = doc.querySelector('link[rel="canonical"]');
    if (!canonical) {
      pageResult.warnings.push('Missing canonical URL');
    } else {
      pageResult.meta.canonical = canonical.getAttribute('href');
      pageResult.passed.push('Canonical URL set');
    }

    // Check Open Graph tags
    const ogTitle = doc.querySelector('meta[property="og:title"]');
    const ogDesc = doc.querySelector('meta[property="og:description"]');
    const ogImage = doc.querySelector('meta[property="og:image"]');

    if (!ogTitle) pageResult.warnings.push('Missing og:title');
    if (!ogDesc) pageResult.warnings.push('Missing og:description');
    if (!ogImage) pageResult.warnings.push('Missing og:image');

    // Check images for alt text
    const images = doc.querySelectorAll('img');
    let imagesWithoutAlt = 0;
    images.forEach(img => {
      const alt = img.getAttribute('alt');
      if (!alt || !alt.trim()) {
        imagesWithoutAlt++;
      }
    });
    if (imagesWithoutAlt > 0) {
      pageResult.warnings.push(`${imagesWithoutAlt} image(s) missing alt text`);
    } else if (images.length > 0) {
      pageResult.passed.push(`All ${images.length} images have alt text`);
    }

    // Check internal links
    const internalLinks = doc.querySelectorAll('a[href^="/"]');
    let brokenLinks = [];
    internalLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href !== '/') {
        const cleanHref = href.replace(/\/$/, '').replace(/^\//, '');
        const targetPath = join(OUT_DIR, cleanHref, 'index.html');
        const altTargetPath = join(OUT_DIR, cleanHref + '.html');

        if (!existsSync(targetPath) && !existsSync(altTargetPath)) {
          const dirPath = join(OUT_DIR, cleanHref);
          if (!existsSync(dirPath)) {
            brokenLinks.push(href);
          }
        }
      }
    });
    if (brokenLinks.length > 0) {
      pageResult.errors.push(`Broken internal links: ${brokenLinks.join(', ')}`);
    } else if (internalLinks.length > 0) {
      pageResult.passed.push(`All ${internalLinks.length} internal links valid`);
    }

    // Check for schema.org
    const schemaScripts = doc.querySelectorAll('script[type="application/ld+json"]');
    if (schemaScripts.length === 0) {
      pageResult.warnings.push('No schema.org structured data found');
    } else {
      pageResult.passed.push(`${schemaScripts.length} schema.org script(s) found`);
    }

    // Check viewport meta
    const viewport = doc.querySelector('meta[name="viewport"]');
    if (!viewport) {
      pageResult.errors.push('Missing viewport meta tag');
    } else {
      pageResult.passed.push('Viewport meta tag present');
    }

    // Check language
    const htmlLang = doc.documentElement.getAttribute('lang');
    if (!htmlLang) {
      pageResult.warnings.push('Missing lang attribute on <html>');
    } else if (htmlLang !== 'fr' && htmlLang !== 'fr-FR') {
      pageResult.warnings.push(`Language is "${htmlLang}", expected "fr" or "fr-FR"`);
    } else {
      pageResult.passed.push(`Language set to "${htmlLang}"`);
    }

  } catch (error) {
    pageResult.errors.push(`Parse error: ${error.message}`);
  }

  results.pages.push(pageResult);

  // Update summary
  if (pageResult.errors.length > 0) results.summary.pagesWithErrors++;
  if (pageResult.warnings.length > 0) results.summary.pagesWithWarnings++;
  results.summary.totalErrors += pageResult.errors.length;
  results.summary.totalWarnings += pageResult.warnings.length;
}

/**
 * Recursively crawl directory for HTML files
 */
function crawlDirectory(dir, baseDir = dir) {
  if (!existsSync(dir)) return;

  const files = readdirSync(dir, { withFileTypes: true });

  for (const file of files) {
    const fullPath = join(dir, file.name);
    const relativePath = fullPath.replace(baseDir, '').replace(/^\//, '');

    if (file.isDirectory()) {
      if (file.name !== '_next') {
        crawlDirectory(fullPath, baseDir);
      }
    } else if (file.name.endsWith('.html')) {
      results.summary.totalPages++;
      analyzePage(fullPath, relativePath || 'index.html');
    }
  }
}

/**
 * Check site-wide requirements
 */
function checkSiteWide() {
  // Check sitemap
  if (!existsSync(join(OUT_DIR, 'sitemap.xml'))) {
    results.errors.push('🔴 Missing sitemap.xml');
  } else {
    results.passed.push('✅ sitemap.xml exists');
  }

  // Check robots.txt
  if (!existsSync(join(OUT_DIR, 'robots.txt'))) {
    results.errors.push('🔴 Missing robots.txt');
  } else {
    results.passed.push('✅ robots.txt exists');
  }
}

/**
 * Generate markdown report
 */
function generateReport() {
  const date = new Date().toISOString().split('T')[0];
  let report = `# SEO Crawl Report - ${date}\n\n`;

  report += `## Summary\n\n`;
  report += `| Metric | Value |\n`;
  report += `|--------|-------|\n`;
  report += `| Pages analyzed | ${results.summary.totalPages} |\n`;
  report += `| Pages with errors | ${results.summary.pagesWithErrors} |\n`;
  report += `| Pages with warnings | ${results.summary.pagesWithWarnings} |\n`;
  report += `| Total errors | ${results.summary.totalErrors} |\n`;
  report += `| Total warnings | ${results.summary.totalWarnings} |\n\n`;

  // Site-wide issues
  if (results.errors.length > 0 || results.passed.length > 0) {
    report += `## Site-Wide Checks\n\n`;
    results.passed.forEach(p => report += `- ${p}\n`);
    results.errors.forEach(e => report += `- ${e}\n`);
    report += '\n';
  }

  // Critical errors
  const pagesWithErrors = results.pages.filter(p => p.errors.length > 0);
  if (pagesWithErrors.length > 0) {
    report += `## 🔴 Critical Issues\n\n`;
    pagesWithErrors.forEach(page => {
      report += `### ${page.path}\n`;
      page.errors.forEach(e => report += `- ❌ ${e}\n`);
      report += '\n';
    });
  }

  // Warnings
  const pagesWithWarnings = results.pages.filter(p => p.warnings.length > 0);
  if (pagesWithWarnings.length > 0) {
    report += `## 🟡 Warnings\n\n`;
    pagesWithWarnings.forEach(page => {
      report += `### ${page.path}\n`;
      page.warnings.forEach(w => report += `- ⚠️ ${w}\n`);
      report += '\n';
    });
  }

  // All clear pages
  const pagesAllClear = results.pages.filter(p => p.errors.length === 0 && p.warnings.length === 0);
  if (pagesAllClear.length > 0) {
    report += `## ✅ Pages Without Issues\n\n`;
    pagesAllClear.forEach(page => {
      report += `- ${page.path}\n`;
    });
    report += '\n';
  }

  return report;
}

/**
 * Main function
 */
function main() {
  console.log('\n🔍 Running SEO Crawl...\n');

  if (!existsSync(OUT_DIR)) {
    console.log('❌ Build directory not found. Run "npm run build" first.\n');
    process.exit(1);
  }

  // Crawl all pages
  crawlDirectory(OUT_DIR);

  // Check site-wide requirements
  checkSiteWide();

  // Print summary
  console.log('📊 SEO Crawl Summary\n');
  console.log(`   Pages analyzed: ${results.summary.totalPages}`);
  console.log(`   Pages with errors: ${results.summary.pagesWithErrors}`);
  console.log(`   Pages with warnings: ${results.summary.pagesWithWarnings}`);
  console.log(`   Total errors: ${results.summary.totalErrors}`);
  console.log(`   Total warnings: ${results.summary.totalWarnings}`);
  console.log('');

  // Site-wide checks
  if (results.errors.length > 0) {
    console.log('🔴 Site-Wide Issues:');
    results.errors.forEach(e => console.log(`   ${e}`));
    console.log('');
  }

  if (results.passed.length > 0) {
    console.log('✅ Site-Wide Passed:');
    results.passed.forEach(p => console.log(`   ${p}`));
    console.log('');
  }

  // Generate and save report
  const report = generateReport();
  const date = new Date().toISOString().split('T')[0];

  // Ensure reports directory exists
  if (!existsSync(REPORTS_DIR)) {
    mkdirSync(REPORTS_DIR, { recursive: true });
  }

  const reportPath = join(REPORTS_DIR, `seo-crawl-${date}.md`);
  writeFileSync(reportPath, report);
  console.log(`📄 Report saved to: .ai/reports/seo-crawl-${date}.md\n`);

  // Exit with error if critical issues found
  if (results.summary.totalErrors > 0 || results.errors.length > 0) {
    process.exit(1);
  }
}

// Run
main();
