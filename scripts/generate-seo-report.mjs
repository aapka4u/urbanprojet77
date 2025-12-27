/**
 * SEO Report Generator for URBAN PROJET 77
 * Combines local crawl data with GSC data to generate weekly report
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const REPORTS_DIR = join(__dirname, '..', '.ai', 'reports');
const SITE_URL = 'https://urbanprojet77.com';

/**
 * Get most recent file matching pattern
 */
function getMostRecentFile(pattern) {
  if (!existsSync(REPORTS_DIR)) return null;

  const files = readdirSync(REPORTS_DIR)
    .filter(f => f.startsWith(pattern))
    .sort()
    .reverse();

  return files.length > 0 ? join(REPORTS_DIR, files[0]) : null;
}

/**
 * Load crawl data
 */
function loadCrawlData() {
  const crawlFile = getMostRecentFile('seo-crawl-');
  if (!crawlFile) {
    console.log('⚠️  No crawl data found. Run "node scripts/seo-crawl.mjs" first.');
    return null;
  }

  console.log(`   Loading crawl data from: ${crawlFile}`);
  return readFileSync(crawlFile, 'utf-8');
}

/**
 * Load GSC data
 */
function loadGSCData() {
  const gscFile = getMostRecentFile('gsc-data-');
  if (!gscFile) {
    console.log('   No GSC data available');
    return null;
  }

  console.log(`   Loading GSC data from: ${gscFile}`);
  try {
    const data = JSON.parse(readFileSync(gscFile, 'utf-8'));
    return data.configured && data.data ? data : null;
  } catch {
    return null;
  }
}

/**
 * Generate the combined SEO report
 */
function generateReport(crawlData, gscData) {
  const date = new Date().toISOString().split('T')[0];
  const dayOfWeek = new Date().toLocaleDateString('fr-FR', { weekday: 'long' });

  let report = `# Rapport SEO Hebdomadaire - ${date}\n\n`;
  report += `> Site: ${SITE_URL}\n`;
  report += `> Généré le: ${dayOfWeek} ${date}\n\n`;

  report += `---\n\n`;

  // Section 1: Local Crawl Results
  report += `## 1. Analyse Technique (Crawl Local)\n\n`;

  if (crawlData) {
    report += crawlData.split('# SEO Crawl Report')[1] || crawlData;
  } else {
    report += `⚠️ Aucune donnée de crawl disponible.\n\n`;
    report += `Exécutez \`npm run build && node scripts/seo-crawl.mjs\` pour générer.\n\n`;
  }

  report += `---\n\n`;

  // Section 2: GSC Data
  report += `## 2. Données Google Search Console\n\n`;

  if (gscData && gscData.data) {
    // TODO: Format actual GSC data when available
    report += `### Performances (28 derniers jours)\n\n`;
    report += `| Métrique | Valeur | Évolution |\n`;
    report += `|----------|--------|----------|\n`;
    report += `| Clics | - | - |\n`;
    report += `| Impressions | - | - |\n`;
    report += `| CTR moyen | - | - |\n`;
    report += `| Position moyenne | - | - |\n\n`;

    report += `### Top Requêtes\n\n`;
    report += `| Requête | Clics | Impressions | Position |\n`;
    report += `|---------|-------|-------------|----------|\n`;
    report += `| (données en attente) | - | - | - |\n\n`;
  } else {
    report += `⚠️ GSC non configuré ou aucune donnée disponible.\n\n`;
    report += `### Configuration requise:\n\n`;
    report += `1. Vérifier la propriété du site dans [Google Search Console](https://search.google.com/search-console)\n`;
    report += `2. Créer des identifiants OAuth dans Google Cloud Console\n`;
    report += `3. Ajouter les variables dans \`.env.local\`:\n`;
    report += `   - \`GSC_CLIENT_ID\`\n`;
    report += `   - \`GSC_CLIENT_SECRET\`\n`;
    report += `   - \`GSC_REFRESH_TOKEN\`\n\n`;
  }

  report += `---\n\n`;

  // Section 3: Recommendations
  report += `## 3. Recommandations\n\n`;

  report += `### Actions Prioritaires\n\n`;

  if (!gscData || !gscData.configured) {
    report += `1. **Configurer Google Search Console** - Essentiel pour le suivi des performances\n`;
  }

  report += `2. **Vérifier les erreurs du crawl** - Corriger les problèmes critiques identifiés ci-dessus\n`;
  report += `3. **Soumettre le sitemap** - S'assurer que \`/sitemap.xml\` est soumis dans GSC\n`;
  report += `4. **Optimiser les balises meta** - Titres < 60 caractères, descriptions 120-160 caractères\n\n`;

  report += `### Opportunités SEO\n\n`;
  report += `- Ajouter des pages de localisation (Meaux, Coulommiers, Provins)\n`;
  report += `- Créer du contenu blog pour les mots-clés longue traîne\n`;
  report += `- Optimiser les images avec des noms de fichiers descriptifs\n`;
  report += `- Ajouter des témoignages clients avec schema.org\n\n`;

  report += `---\n\n`;

  // Section 4: Next Steps
  report += `## 4. Prochaines Étapes\n\n`;
  report += `- [ ] Corriger les erreurs critiques identifiées\n`;
  report += `- [ ] Configurer GSC si non fait\n`;
  report += `- [ ] Planifier la création de contenu\n`;
  report += `- [ ] Prochain rapport: ${getNextReportDate()}\n\n`;

  return report;
}

/**
 * Get next Monday's date
 */
function getNextReportDate() {
  const today = new Date();
  const daysUntilMonday = (8 - today.getDay()) % 7 || 7;
  const nextMonday = new Date(today);
  nextMonday.setDate(today.getDate() + daysUntilMonday);
  return nextMonday.toISOString().split('T')[0];
}

/**
 * Main function
 */
function main() {
  console.log('\n📊 Generating SEO Report...\n');

  // Ensure reports directory exists
  if (!existsSync(REPORTS_DIR)) {
    mkdirSync(REPORTS_DIR, { recursive: true });
  }

  // Load data
  const crawlData = loadCrawlData();
  const gscData = loadGSCData();

  // Generate report
  const report = generateReport(crawlData, gscData);

  // Save report
  const date = new Date().toISOString().split('T')[0];
  const reportPath = join(REPORTS_DIR, `seo-report-${date}.md`);
  writeFileSync(reportPath, report);

  console.log(`\n✅ Report generated: .ai/reports/seo-report-${date}.md\n`);

  // Print summary
  console.log('📋 Report Summary:');
  console.log(`   - Crawl data: ${crawlData ? '✅ Loaded' : '❌ Not available'}`);
  console.log(`   - GSC data: ${gscData ? '✅ Loaded' : '❌ Not configured'}`);
  console.log(`   - Next report: ${getNextReportDate()}\n`);
}

// Run
main();
