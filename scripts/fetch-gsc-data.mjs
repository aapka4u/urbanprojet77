/**
 * Google Search Console Data Fetcher for URBAN PROJET 77
 * Fetches search analytics data from GSC API
 *
 * Requires environment variables:
 * - GSC_CLIENT_ID
 * - GSC_CLIENT_SECRET
 * - GSC_REFRESH_TOKEN
 */

import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const REPORTS_DIR = join(__dirname, '..', '.ai', 'reports');
const SITE_URL = 'https://urbanprojet77.com';

/**
 * Check if GSC credentials are configured
 */
function hasCredentials() {
  return !!(
    process.env.GSC_CLIENT_ID &&
    process.env.GSC_CLIENT_SECRET &&
    process.env.GSC_REFRESH_TOKEN
  );
}

/**
 * Get date range (last 28 days)
 */
function getDateRange() {
  const endDate = new Date();
  endDate.setDate(endDate.getDate() - 1); // Yesterday (GSC data has 1-day delay)

  const startDate = new Date(endDate);
  startDate.setDate(startDate.getDate() - 27); // 28 days total

  return {
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0]
  };
}

/**
 * Fetch data from GSC API (placeholder - requires google-auth-library)
 */
async function fetchGSCData() {
  console.log('\n📊 Fetching Google Search Console data...\n');

  if (!hasCredentials()) {
    console.log('⚠️  GSC credentials not configured.\n');
    console.log('To enable GSC data fetching:');
    console.log('1. Go to Google Cloud Console');
    console.log('2. Create OAuth 2.0 credentials');
    console.log('3. Enable Search Console API');
    console.log('4. Add credentials to .env.local:\n');
    console.log('   GSC_CLIENT_ID=your_client_id');
    console.log('   GSC_CLIENT_SECRET=your_client_secret');
    console.log('   GSC_REFRESH_TOKEN=your_refresh_token\n');

    // Return mock data structure
    return {
      configured: false,
      data: null,
      message: 'GSC not configured'
    };
  }

  const { startDate, endDate } = getDateRange();
  console.log(`   Date range: ${startDate} to ${endDate}`);
  console.log(`   Site: ${SITE_URL}\n`);

  // TODO: Implement actual GSC API calls
  // This requires the google-auth-library package:
  // npm install google-auth-library googleapis
  //
  // Example implementation:
  // const { google } = require('googleapis');
  // const auth = new google.auth.OAuth2(clientId, clientSecret);
  // auth.setCredentials({ refresh_token: refreshToken });
  // const searchconsole = google.searchconsole({ version: 'v1', auth });
  // const response = await searchconsole.searchanalytics.query({
  //   siteUrl: SITE_URL,
  //   requestBody: {
  //     startDate,
  //     endDate,
  //     dimensions: ['query'],
  //     rowLimit: 50
  //   }
  // });

  console.log('⚠️  GSC API integration pending.');
  console.log('   Add google-auth-library and googleapis to implement.\n');

  return {
    configured: true,
    data: null,
    message: 'GSC API integration pending'
  };
}

/**
 * Save GSC data to JSON file
 */
function saveData(data) {
  const date = new Date().toISOString().split('T')[0];

  // Ensure reports directory exists
  if (!existsSync(REPORTS_DIR)) {
    mkdirSync(REPORTS_DIR, { recursive: true });
  }

  const dataPath = join(REPORTS_DIR, `gsc-data-${date}.json`);
  writeFileSync(dataPath, JSON.stringify(data, null, 2));
  console.log(`📄 Data saved to: .ai/reports/gsc-data-${date}.json\n`);
}

/**
 * Main function
 */
async function main() {
  try {
    const result = await fetchGSCData();
    saveData(result);

    if (!result.configured) {
      console.log('ℹ️  Running in offline mode. Local SEO crawl data will be used.\n');
      process.exit(0); // Don't fail if GSC not configured
    }

    if (!result.data) {
      console.log('ℹ️  No data fetched. Check API integration.\n');
      process.exit(0);
    }

    console.log('✅ GSC data fetched successfully.\n');
  } catch (error) {
    console.error('❌ Error fetching GSC data:', error.message);
    console.log('\n   Continuing with local SEO data only.\n');
    process.exit(0); // Don't fail the pipeline
  }
}

// Run
main();
