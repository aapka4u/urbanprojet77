/**
 * Hostinger Capabilities Discovery Script
 * Checks hosting plan, SSH access, PHP support, etc.
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { getWebsites, getHostingDetails } from './hostinger-api-client.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Try to load .env.local
try {
  const envPath = join(__dirname, '..', '.env.local');
  const envContent = readFileSync(envPath, 'utf-8');
  envContent.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split('=');
    if (key && !key.startsWith('#')) {
      const value = valueParts.join('=').trim().replace(/^["']|["']$/g, '');
      process.env[key.trim()] = value;
    }
  });
} catch (e) {
  console.log('No .env.local found, using environment variables');
}

async function discoverCapabilities() {
  console.log('🔍 Discovering Hostinger Hosting Capabilities...\n');

  const capabilities = {
    timestamp: new Date().toISOString(),
    api: {
      available: false,
      websites: null,
      hosting: null,
    },
    assumptions: {
      ssh: false,
      php: true,
      htaccess: true,
      symlinks: false,
    },
    recommendations: [],
  };

  // Try API discovery
  console.log('1. Checking Hostinger API access...');
  try {
    const websites = await getWebsites();
    if (websites) {
      capabilities.api.available = true;
      capabilities.api.websites = websites;
      console.log('   ✅ API access working');
      console.log(`   Found ${websites.length || 0} website(s)`);
    }
  } catch (error) {
    console.log('   ⚠️  API not available or token invalid');
    console.log(`   Error: ${error.message}`);
  }

  try {
    const hosting = await getHostingDetails();
    if (hosting) {
      capabilities.api.hosting = hosting;
      console.log('   ✅ Hosting details retrieved');
    }
  } catch (error) {
    console.log('   ⚠️  Could not fetch hosting details');
  }

  // Make assumptions based on typical Hostinger plans
  console.log('\n2. Making assumptions (safe defaults)...');
  console.log('   📋 Assuming SFTP-only (no SSH) - works on all plans');
  console.log('   📋 Assuming PHP available - standard on Hostinger');
  console.log('   📋 Assuming .htaccess supported - Apache on Hostinger');
  console.log('   📋 Assuming no symlinks - shared hosting limitation');

  // Architecture recommendations
  console.log('\n3. Architecture Recommendations:');
  console.log('   ✅ Use Next.js static export');
  console.log('   ✅ Deploy via SFTP with rename strategy (atomic)');
  console.log('   ✅ Use PHP endpoint for contact form');
  console.log('   ✅ Configure .htaccess for clean URLs');
  console.log('   ✅ No server-side features (static only)');

  capabilities.recommendations = [
    'Use Next.js static export (output: "export")',
    'Deploy via SFTP with atomic rename strategy',
    'Use PHP endpoint for contact form',
    'Configure .htaccess for clean URLs and redirects',
    'No server-side runtime features',
  ];

  // Save report
  const reportPath = join(__dirname, '..', 'migration-data', 'hostinger-capabilities.json');
  const fs = await import('fs/promises');
  await fs.mkdir(join(__dirname, '..', 'migration-data'), { recursive: true });
  await fs.writeFile(reportPath, JSON.stringify(capabilities, null, 2));

  console.log(`\n📄 Capabilities report saved to: ${reportPath}`);
  console.log('\n✅ Discovery complete!');
  console.log('\nNext steps:');
  console.log('   1. Run: npm run extract (to scrape current site)');
  console.log('   2. Review migration-data/hostinger-capabilities.json');
  console.log('   3. Proceed with Next.js project setup');

  return capabilities;
}

// Run discovery
discoverCapabilities().catch(error => {
  console.error('❌ Discovery failed:', error);
  process.exit(1);
});

