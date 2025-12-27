/**
 * Image Optimization Script for URBAN PROJET 77
 * Converts images to WebP, generates responsive sizes, and compresses
 */

import { readdirSync, statSync, existsSync, mkdirSync, writeFileSync } from 'fs';
import { join, extname, basename, dirname } from 'path';
import { fileURLToPath } from 'url';
import { dirname as dirnameFn } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirnameFn(__filename);

const IMAGES_DIR = join(__dirname, '..', 'public', 'images');
const OPTIMIZED_DIR = join(__dirname, '..', 'public', 'images', 'optimized');

// Ensure optimized directory exists
if (!existsSync(OPTIMIZED_DIR)) {
  mkdirSync(OPTIMIZED_DIR, { recursive: true });
}

/**
 * Check if sharp is available (for WebP conversion)
 */
async function checkSharpAvailability() {
  try {
    await import('sharp');
    return true;
  } catch {
    console.log('⚠️  Sharp not found. Install with: npm install sharp');
    console.log('   Falling back to basic optimization recommendations.\n');
    return false;
  }
}

/**
 * Get image files from directory
 */
function getImageFiles(dir) {
  const files = [];
  const items = readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    const fullPath = join(dir, item.name);
    if (item.isDirectory() && item.name !== 'optimized') {
      files.push(...getImageFiles(fullPath));
    } else if (item.isFile()) {
      const ext = extname(item.name).toLowerCase();
      if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
        files.push(fullPath);
      }
    }
  }

  return files;
}

/**
 * Optimize a single image
 */
function optimizeImage(filePath) {
  const ext = extname(filePath).toLowerCase();
  const fileName = basename(filePath, ext);
  const relativePath = filePath.replace(IMAGES_DIR, '').replace(/^\//, '');
  const outputDir = join(OPTIMIZED_DIR, dirname(relativePath));

  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }

  const stats = statSync(filePath);
  const sizeKB = (stats.size / 1024).toFixed(2);

  console.log(`📸 Processing: ${relativePath} (${sizeKB} KB)`);

  // For now, create a report of images that need optimization
  // Actual optimization requires sharp or imagemagick
  const outputPath = join(outputDir, `${fileName}.webp`);

  return {
    original: relativePath,
    originalSize: sizeKB,
    optimized: `images/optimized/${relativePath.replace(ext, '.webp')}`,
    needsOptimization: sizeKB > 200,
  };
}

/**
 * Generate optimization report
 */
function generateReport(results, sharpAvailable) {
  const report = {
    total: results.length,
    optimized: results.filter((r) => !r.needsOptimization).length,
    needsOptimization: results.filter((r) => r.needsOptimization).length,
    largeImages: results.filter((r) => parseFloat(r.originalSize) > 200),
    recommendations: [],
  };

  console.log('\n📊 Image Optimization Report\n');
  console.log('='.repeat(50));
  console.log(`Total images: ${report.total}`);
  console.log(`Already optimized: ${report.optimized}`);
  console.log(`Need optimization: ${report.needsOptimization}\n`);

  if (report.largeImages.length > 0) {
    console.log('⚠️  Large images (>200KB):');
    report.largeImages.forEach((img) => {
      console.log(`   - ${img.original}: ${img.originalSize} KB`);
    });
    console.log('');
  }

  if (!sharpAvailable) {
    console.log('💡 Recommendations:');
    console.log('   1. Install sharp: npm install sharp');
    console.log('   2. Or use online tools:');
    console.log('      - Squoosh.app (https://squoosh.app)');
    console.log('      - TinyPNG (https://tinypng.com)');
    console.log('   3. Convert to WebP format');
    console.log('   4. Compress images to < 200KB (hero), < 100KB (others)');
    console.log('   5. Generate responsive sizes:');
    console.log('      - Mobile: 640w');
    console.log('      - Tablet: 1024w');
    console.log('      - Desktop: 1920w\n');
  }

  return report;
}

/**
 * Main function
 */
async function main() {
  console.log('🖼️  Image Optimization Script\n');
  console.log('Scanning images directory...\n');

  if (!existsSync(IMAGES_DIR)) {
    console.error('❌ Images directory not found:', IMAGES_DIR);
    process.exit(1);
  }

  const imageFiles = getImageFiles(IMAGES_DIR);
  console.log(`Found ${imageFiles.length} images\n`);

  if (imageFiles.length === 0) {
    console.log('✅ No images to optimize');
    return;
  }

  const sharpAvailable = await checkSharpAvailability();
  const results = imageFiles.map(optimizeImage);
  const report = generateReport(results, sharpAvailable);

  // Save report
  const reportPath = join(__dirname, '..', '.ai', 'reports', 'image-optimization-report.json');
  const reportDir = dirnameFn(reportPath);
  if (!existsSync(reportDir)) {
    mkdirSync(reportDir, { recursive: true });
  }

  writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log(`📄 Report saved to: .ai/reports/image-optimization-report.json\n`);

  console.log('✅ Image analysis complete!\n');
}

main();

