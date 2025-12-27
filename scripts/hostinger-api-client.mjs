/**
 * Hostinger API Client
 * Direct API calls bypassing MCP issues
 */

import https from 'https';

const HOSTINGER_API_BASE = 'api.hostinger.com';
const API_TOKEN = process.env.HOSTINGER_API_TOKEN || process.env.API_TOKEN;

/**
 * Make a request to Hostinger API
 */
export async function hostingerRequest(endpoint, method = 'GET', data = null) {
  if (!API_TOKEN) {
    throw new Error('HOSTINGER_API_TOKEN environment variable is required');
  }

  return new Promise((resolve, reject) => {
    const options = {
      hostname: HOSTINGER_API_BASE,
      path: `/v1${endpoint}`,
      method: method,
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'urbanprojet77-migration/1.0',
      },
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          const parsed = body ? JSON.parse(body) : {};
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(parsed);
          } else {
            reject(new Error(`API Error ${res.statusCode}: ${JSON.stringify(parsed)}`));
          }
        } catch (e) {
          resolve(body);
        }
      });
    });

    req.on('error', reject);
    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

/**
 * Get list of websites/domains
 */
export async function getWebsites() {
  try {
    return await hostingerRequest('/domains');
  } catch (error) {
    console.warn('Could not fetch domains via API:', error.message);
    return null;
  }
}

/**
 * Get hosting plan details
 */
export async function getHostingDetails() {
  try {
    return await hostingerRequest('/hosting');
  } catch (error) {
    console.warn('Could not fetch hosting details via API:', error.message);
    return null;
  }
}

/**
 * List files in a directory (if API supports it)
 */
export async function listFiles(path = '/public_html') {
  try {
    return await hostingerRequest(`/files?path=${encodeURIComponent(path)}`);
  } catch (error) {
    console.warn('Could not list files via API:', error.message);
    return null;
  }
}

export default {
  hostingerRequest,
  getWebsites,
  getHostingDetails,
  listFiles,
};

