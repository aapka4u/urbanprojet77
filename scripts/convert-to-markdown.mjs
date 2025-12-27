/**
 * Content Converter for URBAN PROJET 77
 * Converts extracted JSON data to Markdown files and home.json
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const MIGRATION_DIR = join(__dirname, '..', 'migration-data', 'urbanprojet77');
const CONTENT_DIR = join(__dirname, '..', 'content');
const PAGES_JSON = join(MIGRATION_DIR, 'pages.json');
const IMAGE_MAPPING = join(MIGRATION_DIR, 'image-mapping.json');

// Ensure content directories exist
['services', 'pages', 'realisations'].forEach(dir => {
  const path = join(CONTENT_DIR, dir);
  if (!existsSync(path)) {
    mkdirSync(path, { recursive: true });
  }
});

/**
 * Load image mapping
 */
function loadImageMapping() {
  if (existsSync(IMAGE_MAPPING)) {
    return JSON.parse(readFileSync(IMAGE_MAPPING, 'utf-8'));
  }
  return {};
}

/**
 * Replace image URLs with local paths
 */
function replaceImageUrls(text, imageMapping) {
  for (const [originalUrl, localPath] of Object.entries(imageMapping)) {
    text = text.replace(new RegExp(escapeRegExp(originalUrl), 'g'), localPath);
  }
  return text;
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Clean URL path for slug generation
 */
function urlToSlug(url) {
  const path = new URL(url).pathname;

  // Handle weird Hostinger URL format
  if (path.includes('httpsurbanprojet77com')) {
    const cleanPath = path.replace('httpsurbanprojet77com', '').replace(/-and-/g, '-');
    return cleanPath.replace(/^\//, '').replace(/-/g, '-');
  }

  return path.replace(/^\//, '').replace(/\//g, '') || 'home';
}

/**
 * Map page path to content type
 */
function getPageType(path) {
  const slug = urlToSlug(path);

  if (slug === '' || slug === 'home' || path === '/') return 'home';
  if (slug.includes('amenagement') || slug.includes('vrd')) return 'service';
  if (slug.includes('conception') || slug.includes('maisons')) return 'service';
  if (slug.includes('realisation')) return 'realisation';
  if (slug.includes('contact')) return 'page';
  if (slug.includes('mention') || slug.includes('politique') || slug.includes('confidentialite')) return 'legal';

  return 'page';
}

/**
 * Generate Markdown frontmatter
 */
function generateFrontmatter(page, slug) {
  const date = new Date().toISOString().split('T')[0];

  return `---
title: "${page.title.replace(/"/g, '\\"')}"
slug: "${slug}"
description: "${(page.metaDescription || '').replace(/"/g, '\\"').replace(/\n/g, ' ').substring(0, 160)}"
keywords:
  - "${slug.replace(/-/g, ' ')} 77"
  - "Seine-et-Marne"
schema: "WebPage"
lastUpdated: "${date}"
---`;
}

/**
 * Generate Markdown content from page data
 */
function generateMarkdown(page) {
  const content = page.content;
  let md = '';

  // H1 headings
  if (content.h1 && content.h1.length > 0) {
    const h1Text = content.h1.join(' ');
    if (h1Text.trim()) {
      md += `# ${h1Text.trim()}\n\n`;
    }
  }

  // H2 headings with content
  if (content.h2 && content.h2.length > 0) {
    content.h2.forEach(h2 => {
      if (h2.trim()) {
        md += `## ${h2.trim()}\n\n`;
      }
    });
  }

  // H3 headings as sections
  if (content.h3 && content.h3.length > 0) {
    content.h3.forEach(h3 => {
      if (h3.trim() && h3.length > 10) {
        md += `### ${h3.trim()}\n\n`;
      }
    });
  }

  // Paragraphs (filter out noise)
  if (content.paragraphs && content.paragraphs.length > 0) {
    const validParagraphs = content.paragraphs.filter(p =>
      p.trim().length > 20 &&
      !p.includes('cookie') &&
      !p.includes('©') &&
      !p.includes('All rights reserved')
    );

    validParagraphs.forEach(p => {
      md += `${p.trim()}\n\n`;
    });
  }

  return md;
}

/**
 * Generate home.json for hybrid homepage
 */
function generateHomeJson(page, imageMapping) {
  const content = page.content;

  // Extract hero content
  const heroTitle = content.h1 ? content.h1.join(' ') : 'URBAN PROJET 77';

  // Extract service descriptions from h3
  const services = [];
  if (content.h3) {
    for (let i = 0; i < content.h3.length; i += 2) {
      const title = content.h3[i] || '';
      const subtitle = content.h3[i + 1] || '';
      if (title && !title.includes('Besoin') && !title.includes('Découvrez')) {
        services.push({
          title: title.trim(),
          subtitle: subtitle.trim()
        });
      }
    }
  }

  // Find logo image
  let logoSrc = '/images/logo-up77.jpg';
  if (content.images) {
    const logoImg = content.images.find(img =>
      img.alt && img.alt.toLowerCase().includes('logo')
    );
    if (logoImg && imageMapping[logoImg.src]) {
      logoSrc = imageMapping[logoImg.src];
    }
  }

  const homeData = {
    hero: {
      title: 'Bienvenue sur URBAN PROJET 77 !',
      subtitle: 'Concevoir et valoriser les espaces de vie de demain.',
      tagline: heroTitle
    },
    services: [
      {
        id: 'vrd',
        title: 'Aménagements paysagers et VRD',
        subtitle: '(Voiries et Réseaux Divers)',
        description: 'Bureau d\'étude spécialisé en aménagements paysagers et VRD en Seine-et-Marne.',
        link: '/amenagements-paysagers-vrd',
        image: '/images/service-vrd.jpg'
      },
      {
        id: 'maisons',
        title: 'Conception de maisons individuelles',
        subtitle: 'et aménagements associés',
        description: 'Conception et accompagnement pour vos projets de construction en Seine-et-Marne.',
        link: '/conception-maisons',
        image: '/images/hero-landscape.jpg'
      }
    ],
    cta: {
      title: 'Besoin d\'un projet d\'aménagement ou d\'une maison bien conçue ?',
      description: 'URBAN PROJET 77 met son expertise à votre disposition pour concevoir des solutions sur mesure, durables et parfaitement adaptées à vos besoins.',
      buttonText: 'Contactez-nous',
      buttonLink: '/contact'
    },
    contact: {
      email: 'contact@urbanprojet77.com',
      phone: '09 51 68 80 67',
      address: '122B Rue de Vaux, 77260 Chamigny'
    },
    logo: logoSrc,
    metaTitle: page.title,
    metaDescription: page.metaDescription
  };

  return homeData;
}

/**
 * Main function
 */
function main() {
  console.log('\n📝 Converting extracted data to content files...\n');

  // Load data
  if (!existsSync(PAGES_JSON)) {
    console.log('❌ pages.json not found. Run "npm run extract" first.');
    process.exit(1);
  }

  const pages = JSON.parse(readFileSync(PAGES_JSON, 'utf-8'));
  const imageMapping = loadImageMapping();

  let homeCreated = false;
  let servicesCreated = 0;
  let pagesCreated = 0;

  for (const page of pages) {
    const pageType = getPageType(page.url);
    const slug = urlToSlug(page.url);

    // Skip duplicate home page
    if (pageType === 'home') {
      if (homeCreated) continue;

      // Generate home.json
      const homeData = generateHomeJson(page, imageMapping);
      const homePath = join(CONTENT_DIR, 'home.json');
      writeFileSync(homePath, JSON.stringify(homeData, null, 2));
      console.log(`   ✅ Created: content/home.json`);
      homeCreated = true;
      continue;
    }

    // Determine slug for services
    let finalSlug = slug;
    if (slug.includes('amenagement') || slug.includes('vrd')) {
      finalSlug = 'amenagements-paysagers-vrd';
    } else if (slug.includes('conception')) {
      finalSlug = 'conception-maisons';
    } else if (slug.includes('contact')) {
      finalSlug = 'contact';
    } else if (slug.includes('mention')) {
      finalSlug = 'mentions-legales';
    } else if (slug.includes('politique') || slug.includes('confidentialite')) {
      finalSlug = 'politique-confidentialite';
    } else if (slug.includes('realisation')) {
      if (slug.includes('vrd')) {
        finalSlug = 'realisations-vrd';
      } else {
        finalSlug = 'realisations-maisons';
      }
    }

    // Generate content
    const frontmatter = generateFrontmatter(page, finalSlug);
    const markdown = generateMarkdown(page);
    const fullContent = `${frontmatter}\n\n${markdown}`;

    // Determine output path
    let outputPath;
    if (pageType === 'service') {
      outputPath = join(CONTENT_DIR, 'services', `${finalSlug}.md`);
      servicesCreated++;
    } else if (pageType === 'realisation') {
      outputPath = join(CONTENT_DIR, 'realisations', `${finalSlug}.md`);
      pagesCreated++;
    } else {
      outputPath = join(CONTENT_DIR, 'pages', `${finalSlug}.md`);
      pagesCreated++;
    }

    // Write file (skip if duplicate slug)
    if (!existsSync(outputPath)) {
      writeFileSync(outputPath, replaceImageUrls(fullContent, imageMapping));
      console.log(`   ✅ Created: ${outputPath.replace(join(__dirname, '..'), '')}`);
    }
  }

  console.log(`\n✅ Conversion complete!`);
  console.log(`   Home: ${homeCreated ? 1 : 0}`);
  console.log(`   Services: ${servicesCreated}`);
  console.log(`   Pages: ${pagesCreated}`);
  console.log(`\n   Files saved to: content/\n`);
}

// Run
main();
