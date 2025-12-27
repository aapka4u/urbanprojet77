# URBAN PROJET 77 - AI Website Management

## Project Overview

- **Business**: Bureau d'étude VRD et paysagiste
- **Location**: 122B Rue de Vaux, 77260 Chamigny, Seine-et-Marne
- **Site**: https://urbanprojet77.com
- **Stack**: Next.js 14 static export → Hostinger SFTP deployment

## Content Model

### Markdown Content (AI-Editable)
Located in `content/` directory:
- `content/services/*.md` - Service pages (VRD, paysagisme, conception maisons)
- `content/locations/*.md` - Location-based landing pages (Meaux, Coulommiers, etc.)
- `content/blog/*.md` - Blog posts (future)
- `content/meta.json` - Site-wide metadata and navigation

### TSX Pages (Core Structure)
Located in `src/app/`:
- `page.tsx` - Homepage
- `contact/page.tsx` - Contact form
- `mentions-legales/page.tsx` - Legal pages
- `[slug]/page.tsx` - Dynamic route for markdown content

## AI Workflow (STRICT)

```
1. AI proposes changes → writes to .ai/drafts/
2. Human reviews draft
3. If approved → move to content/ or src/
4. Run pre-deploy QA: npm run qa
5. If QA passes → deploy: npm run deploy
```

**IMPORTANT**: AI should NEVER write directly to `src/` or `content/`. Always use `.ai/drafts/` first.

## Available Commands

### Slash Commands (Claude Code)
- `/seo-audit` - Run local crawl + GSC data analysis
- `/content-generate [topic]` - Generate SEO content to drafts
- `/deploy` - Build, QA, deploy to Hostinger
- `/analytics-report` - GSC rankings + traffic report

### NPM Scripts
```bash
npm run dev          # Start dev server
npm run build        # Build static site
npm run qa           # Run pre-deploy QA checks
npm run deploy       # Build + QA + deploy to Hostinger
npm run deploy:force # Deploy without QA (use with caution)
npm run sitemap      # Generate sitemap.xml
npm run seo:crawl    # Run SEO crawl on built site
```

## Data Sources

| Source | Purpose | Status |
|--------|---------|--------|
| Google Search Console | Rankings, clicks, indexing | Primary |
| Local crawl | Broken links, missing meta | Always available |
| Google Analytics | Traffic, behavior | Optional |
| Ahrefs | NOT available | Budget constraint |

## SEO Targets

### Primary Keywords
- "bureau d'étude VRD 77"
- "paysagiste Seine-et-Marne"
- "conception maison individuelle 77"

### Local Keywords
- "Chamigny", "Meaux", "Coulommiers", "Provins", "Fontainebleau"

### Content Rules
- Language: French (fr-FR)
- Always include "77" or "Seine-et-Marne" in titles
- CTA to /contact on every service page
- Minimum 2 internal links per page
- Title < 60 chars, description 140-160 chars

## File Structure

```
urbanprojet77/
├── CLAUDE.md                    # This file
├── .cursorrules                 # Cursor AI rules
├── .claude/commands/            # Slash commands
├── .ai/
│   ├── drafts/                  # AI-generated drafts (review first!)
│   ├── reports/                 # Generated reports
│   ├── prompts/                 # Reusable AI prompts
│   └── templates/               # Content templates
├── content/                     # Markdown content
│   ├── services/
│   ├── locations/
│   └── meta.json
├── src/
│   ├── app/                     # Next.js pages
│   ├── components/              # React components
│   └── lib/                     # Utilities
├── public/                      # Static assets
├── scripts/                     # Build/deploy scripts
└── .github/workflows/           # GitHub Actions
```

## Quality Checklist

Before any deployment:
- [ ] `npm run build` succeeds
- [ ] `npm run qa` passes (no errors)
- [ ] All pages have unique titles (< 60 chars)
- [ ] All pages have meta descriptions (140-160 chars)
- [ ] No broken internal links
- [ ] sitemap.xml exists
- [ ] robots.txt exists

## Contact

- **Email**: contact@urbanprojet77.com
- **Address**: 122B Rue de Vaux, 77260 Chamigny
