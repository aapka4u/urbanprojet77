/**
 * Pre-Deploy QA Script for URBAN PROJET 77
 * Validates the built site before deployment
 */

import { readdirSync, readFileSync, existsSync } from 'fs';
import { join } from 'path';
import { JSDOM } from 'jsdom';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const OUT_DIR = join(__dirname, '..', 'out');
const errors = [];
const warnings = [];
const passed = [];

/**
 * Check if build directory exists
 */
function checkBuildExists() {
  if (!existsSync(OUT_DIR)) {
    errors.push('🔴 Build directory not found. Run "npm run build" first.');
    return false;
  }
  passed.push('✅ Build directory exists');
  return true;
}

/**
 * Check required files
 */
function checkRequiredFiles() {
  const requiredFiles = [
    { path: 'sitemap.xml', name: 'Sitemap' },
    { path: 'robots.txt', name: 'robots.txt' },
    { path: 'index.html', name: 'Homepage' },
  ];

  for (const file of requiredFiles) {
    const filePath = join(OUT_DIR, file.path);
    if (!existsSync(filePath)) {
      errors.push(`🔴 Missing ${file.name}: ${file.path}`);
    } else {
      passed.push(`✅ ${file.name} exists`);
    }
  }
}

/**
 * Check a single HTML page
 */
function checkPage(filePath, relativePath) {
  try {
    const html = readFileSync(filePath, 'utf-8');
    const dom = new JSDOM(html);
    const doc = dom.window.document;

    // Check title
    const title = doc.querySelector('title');
    if (!title || !title.textContent.trim()) {
      errors.push(`🔴 Missing <title>: ${relativePath}`);
    } else {
      const titleText = title.textContent.trim();
      if (titleText.length > 60) {
        warnings.push(`🟡 Title too long (${titleText.length} chars): ${relativePath}`);
      }
    }

    // Check meta description
    const desc = doc.querySelector('meta[name="description"]');
    if (!desc || !desc.content || !desc.content.trim()) {
      errors.push(`🔴 Missing meta description: ${relativePath}`);
    } else {
      const descLength = desc.content.trim().length;
      if (descLength < 120) {
        warnings.push(`🟡 Description too short (${descLength} chars): ${relativePath}`);
      } else if (descLength > 160) {
        warnings.push(`🟡 Description too long (${descLength} chars): ${relativePath}`);
      }
    }

    // Check H1
    const h1s = doc.querySelectorAll('h1');
    if (h1s.length === 0) {
      errors.push(`🔴 Missing H1: ${relativePath}`);
    } else if (h1s.length > 1) {
      warnings.push(`🟡 Multiple H1 tags (${h1s.length}): ${relativePath}`);
    }

    // Check canonical
    const canonical = doc.querySelector('link[rel="canonical"]');
    if (!canonical) {
      warnings.push(`🟡 Missing canonical URL: ${relativePath}`);
    }

    // Check internal links
    const links = doc.querySelectorAll('a[href^="/"]');
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href !== '/') {
        // Normalize the path
        const cleanHref = href.replace(/\/$/, '').replace(/^\//, '');
        const targetPath = join(OUT_DIR, cleanHref, 'index.html');
        const altTargetPath = join(OUT_DIR, cleanHref + '.html');

        if (!existsSync(targetPath) && !existsSync(altTargetPath)) {
          // Check if it's a directory with index.html
          const dirPath = join(OUT_DIR, cleanHref);
          if (!existsSync(dirPath)) {
            errors.push(`🔴 Broken link: ${href} (in ${relativePath})`);
          }
        }
      }
    });

    // Check images have alt text
    const images = doc.querySelectorAll('img');
    images.forEach(img => {
      const alt = img.getAttribute('alt');
      const src = img.getAttribute('src');
      if (!alt || !alt.trim()) {
        warnings.push(`🟡 Image missing alt text: ${src} (in ${relativePath})`);
      }
    });

  } catch (error) {
    errors.push(`🔴 Error parsing ${relativePath}: ${error.message}`);
  }
}

/**
 * Recursively crawl and check all HTML files
 */
function crawlDirectory(dir, baseDir = dir) {
  if (!existsSync(dir)) return;

  const files = readdirSync(dir, { withFileTypes: true });

  for (const file of files) {
    const fullPath = join(dir, file.name);
    const relativePath = fullPath.replace(baseDir, '').replace(/^\//, '');

    if (file.isDirectory()) {
      // Skip _next directory (Next.js internals)
      if (file.name !== '_next') {
        crawlDirectory(fullPath, baseDir);
      }
    } else if (file.name.endsWith('.html')) {
      checkPage(fullPath, relativePath || 'index.html');
    }
  }
}

/**
 * Check schema.org data on homepage
 */
function checkSchema() {
  const indexPath = join(OUT_DIR, 'index.html');
  if (!existsSync(indexPath)) return;

  const html = readFileSync(indexPath, 'utf-8');
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
  if (scripts.length === 0) {
    warnings.push('🟡 No schema.org data found on homepage');
  } else {
    let hasLocalBusiness = false;
    scripts.forEach(script => {
      try {
        const data = JSON.parse(script.textContent);
        if (data['@type'] === 'LocalBusiness') {
          hasLocalBusiness = true;
        }
      } catch (e) {
        warnings.push('🟡 Invalid JSON-LD schema on homepage');
      }
    });

    if (hasLocalBusiness) {
      passed.push('✅ LocalBusiness schema found');
    } else {
      warnings.push('🟡 Missing LocalBusiness schema on homepage');
    }
  }
}

/**
 * Main QA function
 */
function runQA() {
  console.log('\n📋 URBAN PROJET 77 - Pre-Deploy QA\n');
  console.log('='.repeat(50));

  // Check build exists
  if (!checkBuildExists()) {
    console.log('\n❌ QA FAILED - Build not found\n');
    process.exit(1);
  }

  // Check required files
  checkRequiredFiles();

  // Crawl all pages
  console.log('\n🔍 Checking all pages...\n');
  crawlDirectory(OUT_DIR);

  // Check schema
  checkSchema();

  // Report results
  console.log('\n' + '='.repeat(50));
  console.log('\n📊 QA Results\n');

  if (passed.length > 0) {
    console.log('✅ PASSED:');
    passed.forEach(p => console.log(`   ${p}`));
  }

  if (warnings.length > 0) {
    console.log('\n⚠️  WARNINGS:');
    warnings.forEach(w => console.log(`   ${w}`));
  }

  if (errors.length > 0) {
    console.log('\n❌ ERRORS (must fix before deploy):');
    errors.forEach(e => console.log(`   ${e}`));
  }

  console.log('\n' + '='.repeat(50));

  // Summary
  console.log(`\n📈 Summary: ${passed.length} passed, ${warnings.length} warnings, ${errors.length} errors\n`);

  if (errors.length > 0) {
    console.log('❌ QA FAILED - Fix errors before deploying\n');
    process.exit(1);
  } else if (warnings.length > 0) {
    console.log('⚠️  QA PASSED with warnings - Review before deploying\n');
    process.exit(0);
  } else {
    console.log('✅ QA PASSED - Ready to deploy!\n');
    process.exit(0);
  }
}

// Run QA
runQA();
