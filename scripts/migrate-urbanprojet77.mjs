/**
 * Content Extraction Script for urbanprojet77.com
 * Uses Playwright to scrape all pages and extract content
 */

import { chromium } from 'playwright';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const SITE_URL = 'https://urbanprojet77.com';
const OUTPUT_DIR = join(__dirname, '..', 'migration-data', 'urbanprojet77');

// Ensure output directory exists
if (!existsSync(OUTPUT_DIR)) {
  mkdirSync(OUTPUT_DIR, { recursive: true });
}
if (!existsSync(join(OUTPUT_DIR, 'images'))) {
  mkdirSync(join(OUTPUT_DIR, 'images'), { recursive: true });
}

const extractedPages = [];
const menuStructure = {
  items: [],
  footer: null,
};
const siteMetadata = {
  title: '',
  description: '',
  business: {
    name: 'URBAN PROJET 77',
    address: '122B Rue de Vaux, 77260 Chamigny',
    phone: '',
    email: '',
    siret: '',
  },
};

/**
 * Extract text content from a page
 */
function extractTextContent(page) {
  return {
    title: page.querySelector('title')?.textContent?.trim() || '',
    h1: Array.from(page.querySelectorAll('h1')).map(h => h.textContent.trim()),
    h2: Array.from(page.querySelectorAll('h2')).map(h => h.textContent.trim()),
    h3: Array.from(page.querySelectorAll('h3')).map(h => h.textContent.trim()),
    paragraphs: Array.from(page.querySelectorAll('p')).map(p => p.textContent.trim()).filter(p => p),
    lists: Array.from(page.querySelectorAll('ul, ol')).map(list => 
      Array.from(list.querySelectorAll('li')).map(li => li.textContent.trim())
    ),
  };
}

/**
 * Extract images from a page
 */
function extractImages(page) {
  return Array.from(page.querySelectorAll('img')).map(img => ({
    src: img.src,
    alt: img.alt || '',
    width: img.width || null,
    height: img.height || null,
  }));
}

/**
 * Extract links from a page
 */
function extractLinks(page) {
  return Array.from(page.querySelectorAll('a')).map(link => ({
    href: link.href,
    text: link.textContent.trim(),
    isInternal: link.href.startsWith(SITE_URL) || link.href.startsWith('/'),
  }));
}

/**
 * Download image
 */
async function downloadImage(page, url, filename) {
  try {
    const response = await page.goto(url, { waitUntil: 'networkidle' });
    if (response && response.ok()) {
      const buffer = await response.body();
      writeFileSync(join(OUTPUT_DIR, 'images', filename), buffer);
      return true;
    }
  } catch (error) {
    console.warn(`Failed to download ${url}:`, error.message);
  }
  return false;
}

/**
 * Scrape a single page
 */
async function scrapePage(browser, url, path) {
  console.log(`📄 Scraping: ${url}`);
  
  const page = await browser.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    
    // Wait for content to load
    await page.waitForTimeout(2000);

    // Extract metadata
    const title = await page.title();
    const metaDescription = await page.$eval('meta[name="description"]', el => el.content).catch(() => '');
    const canonical = await page.$eval('link[rel="canonical"]', el => el.href).catch(() => '');

    // Extract content
    const content = await page.evaluate(() => {
      return {
        title: document.title,
        h1: Array.from(document.querySelectorAll('h1')).map(h => h.textContent.trim()),
        h2: Array.from(document.querySelectorAll('h2')).map(h => h.textContent.trim()),
        h3: Array.from(document.querySelectorAll('h3')).map(h => h.textContent.trim()),
        paragraphs: Array.from(document.querySelectorAll('p')).map(p => p.textContent.trim()).filter(p => p),
        lists: Array.from(document.querySelectorAll('ul, ol')).map(list => 
          Array.from(list.querySelectorAll('li')).map(li => li.textContent.trim())
        ),
        images: Array.from(document.querySelectorAll('img')).map(img => ({
          src: img.src,
          alt: img.alt || '',
          width: img.width || 0,
          height: img.height || 0,
        })),
        links: Array.from(document.querySelectorAll('a')).map(link => ({
          href: link.href,
          text: link.textContent.trim(),
        })),
      };
    });

    // Extract navigation menu
    const navLinks = await page.evaluate(() => {
      const nav = document.querySelector('nav, header nav, .menu, .navigation');
      if (!nav) return [];
      return Array.from(nav.querySelectorAll('a')).map(link => ({
        href: link.href,
        text: link.textContent.trim(),
      }));
    });

    // Extract footer
    const footer = await page.evaluate(() => {
      const footerEl = document.querySelector('footer');
      if (!footerEl) return null;
      return {
        text: footerEl.textContent.trim(),
        links: Array.from(footerEl.querySelectorAll('a')).map(link => ({
          href: link.href,
          text: link.textContent.trim(),
        })),
      };
    });

    // Take screenshot
    const screenshotPath = join(OUTPUT_DIR, 'images', `screenshot-${path.replace(/\//g, '-') || 'home'}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });

    const pageData = {
      url,
      path,
      title,
      metaDescription,
      canonical,
      content,
      navLinks,
      footer,
      screenshot: screenshotPath,
      extractedAt: new Date().toISOString(),
    };

    extractedPages.push(pageData);
    console.log(`   ✅ Extracted: ${title}`);

    return pageData;
  } catch (error) {
    console.error(`   ❌ Error scraping ${url}:`, error.message);
    return null;
  } finally {
    await page.close();
  }
}

/**
 * Find all pages by following links
 */
async function discoverPages(browser, startUrl) {
  const visited = new Set();
  const toVisit = [startUrl];
  const pages = [];

  while (toVisit.length > 0) {
    const url = toVisit.shift();
    if (visited.has(url)) continue;
    visited.add(url);

    const page = await browser.newPage();
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      
      // Extract all internal links
      const links = await page.evaluate((siteUrl) => {
        return Array.from(document.querySelectorAll('a'))
          .map(link => link.href)
          .filter(href => {
            try {
              const url = new URL(href);
              return url.origin === siteUrl || href.startsWith('/');
            } catch {
              return false;
            }
          })
          .map(href => {
            if (href.startsWith('/')) {
              return `${siteUrl}${href}`;
            }
            return href;
          });
      }, SITE_URL);

      // Add new links to queue
      links.forEach(link => {
        if (!visited.has(link) && link.startsWith(SITE_URL)) {
          toVisit.push(link);
        }
      });

      pages.push(url);
    } catch (error) {
      console.warn(`Could not visit ${url}:`, error.message);
    } finally {
      await page.close();
    }
  }

  return Array.from(visited);
}

/**
 * Main extraction function
 */
async function extractContent() {
  console.log('🚀 Starting content extraction from urbanprojet77.com\n');

  const browser = await chromium.launch({ headless: true });
  
  try {
    // Discover all pages
    console.log('1. Discovering all pages...');
    const allPages = await discoverPages(browser, SITE_URL);
    console.log(`   Found ${allPages.length} page(s) to extract\n`);

    // Scrape each page
    console.log('2. Extracting content from each page...');
    for (const pageUrl of allPages) {
      const path = new URL(pageUrl).pathname;
      await scrapePage(browser, pageUrl, path);
    }

    // Extract menu structure from homepage
    console.log('\n3. Extracting menu structure...');
    const homePage = await browser.newPage();
    await homePage.goto(SITE_URL, { waitUntil: 'networkidle' });
    const menuData = await homePage.evaluate(() => {
      const nav = document.querySelector('nav, header nav, .menu, .navigation');
      if (!nav) return { items: [] };
      return {
        items: Array.from(nav.querySelectorAll('a')).map(link => ({
          href: link.href,
          text: link.textContent.trim(),
        })),
      };
    });
    menuStructure.items = menuData.items;

    const footerData = await homePage.evaluate(() => {
      const footer = document.querySelector('footer');
      if (!footer) return null;
      return {
        text: footer.textContent.trim(),
        links: Array.from(footer.querySelectorAll('a')).map(link => ({
          href: link.href,
          text: link.textContent.trim(),
        })),
      };
    });
    menuStructure.footer = footerData;
    await homePage.close();

    // Save extracted data
    console.log('\n4. Saving extracted data...');
    writeFileSync(
      join(OUTPUT_DIR, 'pages.json'),
      JSON.stringify(extractedPages, null, 2)
    );
    writeFileSync(
      join(OUTPUT_DIR, 'menu-structure.json'),
      JSON.stringify(menuStructure, null, 2)
    );
    writeFileSync(
      join(OUTPUT_DIR, 'site-metadata.json'),
      JSON.stringify(siteMetadata, null, 2)
    );

    console.log(`\n✅ Extraction complete!`);
    console.log(`   📄 Pages extracted: ${extractedPages.length}`);
    console.log(`   📁 Output directory: ${OUTPUT_DIR}`);
    console.log('\nNext steps:');
    console.log('   1. Review migration-data/urbanprojet77/pages.json');
    console.log('   2. Review migration-data/urbanprojet77/menu-structure.json');
    console.log('   3. Proceed with Next.js project setup');

  } catch (error) {
    console.error('❌ Extraction failed:', error);
    throw error;
  } finally {
    await browser.close();
  }
}

// Run extraction
extractContent().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});

