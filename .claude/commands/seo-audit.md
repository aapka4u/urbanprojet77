# SEO Audit Command

Run a comprehensive SEO audit for urbanprojet77.com using local crawl and optional GSC data.

## Instructions

### Step 1: Build the Site
First, ensure the site is built:
```bash
npm run build
```

### Step 2: Run Local SEO Crawl
Analyze all HTML files in `out/` directory:

**Check for each page:**
- [ ] Has `<title>` tag (< 60 characters)
- [ ] Has `<meta name="description">` (140-160 characters)
- [ ] Has exactly one `<h1>` tag
- [ ] Has alt text on all images
- [ ] No broken internal links
- [ ] Has canonical URL

**Check site-wide:**
- [ ] `sitemap.xml` exists and is valid
- [ ] `robots.txt` exists and is correct
- [ ] LocalBusiness schema on homepage
- [ ] Service schema on service pages

### Step 3: Fetch GSC Data (If Configured)
If Google Search Console is configured, fetch:
- Top 50 queries (last 28 days)
- Pages with high impressions but low clicks
- Indexing errors
- Mobile usability issues

### Step 4: Generate Report

Create report at `.ai/reports/seo-audit-{YYYY-MM-DD}.md` with format:

```markdown
# SEO Audit Report - {Date}

## Summary
- Pages analyzed: X
- Errors: X
- Warnings: X
- Passed: X

## Critical Issues (🔴 Fix Immediately)
[List critical issues]

## Important Issues (🟡 Fix This Week)
[List important issues]

## Recommendations (🟢 Nice to Have)
[List recommendations]

## GSC Insights (If Available)
### Top Queries
| Query | Clicks | Impressions | CTR | Position |
|-------|--------|-------------|-----|----------|

### Opportunities
[High impressions, low clicks queries]

## Next Steps
1. [Action item]
2. [Action item]
```

### Fallback (No GSC)
If GSC is not configured, run local crawl only and note:
> "GSC not configured. Set up GSC for ranking and click data."

## Output
Save report to: `.ai/reports/seo-audit-{date}.md`
Display summary in terminal.
