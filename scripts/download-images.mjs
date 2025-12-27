/**
 * Image Downloader for URBAN PROJET 77
 * Downloads all images from extracted pages.json
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, basename, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import https from 'https';
import http from 'http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const MIGRATION_DIR = join(__dirname, '..', 'migration-data', 'urbanprojet77');
const PUBLIC_IMAGES_DIR = join(__dirname, '..', 'public', 'images');
const PAGES_JSON = join(MIGRATION_DIR, 'pages.json');

// Ensure output directory exists
if (!existsSync(PUBLIC_IMAGES_DIR)) {
  mkdirSync(PUBLIC_IMAGES_DIR, { recursive: true });
}

const imageMapping = {};
const downloadedUrls = new Set();

/**
 * Download a single image
 */
function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;

    protocol.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      }
    }, (response) => {
      // Handle redirects
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        downloadImage(response.headers.location, filename)
          .then(resolve)
          .catch(reject);
        return;
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }

      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => {
        const buffer = Buffer.concat(chunks);
        const filepath = join(PUBLIC_IMAGES_DIR, filename);
        writeFileSync(filepath, buffer);
        resolve(filepath);
      });
      response.on('error', reject);
    }).on('error', reject);
  });
}

/**
 * Generate a safe filename from URL
 */
function generateFilename(url, index) {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/');
    const originalName = pathParts[pathParts.length - 1];

    // Get extension
    let ext = extname(originalName).toLowerCase();
    if (!ext || ext.length > 5) {
      // Try to determine from URL patterns
      if (url.includes('format=auto')) ext = '.webp';
      else if (url.includes('.jpg') || url.includes('.jpeg')) ext = '.jpg';
      else if (url.includes('.png')) ext = '.png';
      else ext = '.jpg'; // Default
    }

    // Create descriptive name based on URL patterns
    let name = '';

    if (url.includes('logo')) {
      name = 'logo';
    } else if (url.includes('up-77')) {
      name = 'logo-up77';
    } else if (url.includes('pexels')) {
      name = 'hero-landscape';
    } else if (url.includes('unsplash')) {
      name = 'gradient-bg';
    } else if (url.includes('088439')) {
      name = 'service-vrd';
    } else if (url.includes('initial')) {
      name = 'logo-initial';
    } else {
      name = `image-${index}`;
    }

    return `${name}${ext}`;
  } catch {
    return `image-${index}.jpg`;
  }
}

/**
 * Main function
 */
async function main() {
  console.log('\n📷 Downloading images from extracted data...\n');

  // Load pages.json
  if (!existsSync(PAGES_JSON)) {
    console.log('❌ pages.json not found. Run "npm run extract" first.');
    process.exit(1);
  }

  const pages = JSON.parse(readFileSync(PAGES_JSON, 'utf-8'));

  // Collect all unique images
  const allImages = [];
  for (const page of pages) {
    if (page.content && page.content.images) {
      for (const img of page.content.images) {
        if (img.src && !downloadedUrls.has(img.src)) {
          downloadedUrls.add(img.src);
          allImages.push({
            src: img.src,
            alt: img.alt || '',
            width: img.width,
            height: img.height
          });
        }
      }
    }
  }

  console.log(`   Found ${allImages.length} unique images to download\n`);

  // Download each image
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < allImages.length; i++) {
    const img = allImages[i];
    const filename = generateFilename(img.src, i);

    // Avoid duplicates with same filename
    let finalFilename = filename;
    let counter = 1;
    while (imageMapping[finalFilename]) {
      const ext = extname(filename);
      const base = basename(filename, ext);
      finalFilename = `${base}-${counter}${ext}`;
      counter++;
    }

    console.log(`   Downloading: ${finalFilename}`);

    try {
      await downloadImage(img.src, finalFilename);
      imageMapping[img.src] = `/images/${finalFilename}`;
      successCount++;
    } catch (error) {
      console.log(`   ⚠️  Failed: ${error.message}`);
      failCount++;
    }
  }

  // Save image mapping
  const mappingPath = join(MIGRATION_DIR, 'image-mapping.json');
  writeFileSync(mappingPath, JSON.stringify(imageMapping, null, 2));

  console.log(`\n✅ Download complete!`);
  console.log(`   Success: ${successCount}`);
  console.log(`   Failed: ${failCount}`);
  console.log(`   Mapping saved to: migration-data/urbanprojet77/image-mapping.json`);
  console.log(`   Images saved to: public/images/\n`);
}

// Run
main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
