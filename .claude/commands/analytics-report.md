# Analytics Report Command

Generate analytics report from Google Search Console data.

## Prerequisites
- Google Search Console must be configured
- GSC API credentials in `.env.local`
- Site verified in GSC

## Instructions

### Step 1: Check GSC Configuration
Verify GSC is configured:
```bash
# Check if credentials exist
cat .env.local | grep GSC_
```

If not configured, show setup instructions and exit.

### Step 2: Fetch GSC Data (Last 28 Days)
Retrieve from GSC API:
- Total clicks
- Total impressions
- Average CTR (Click-Through Rate)
- Average position
- Top 20 queries by clicks
- Top 20 pages by clicks
- Queries with high impressions but low clicks (opportunities)

### Step 3: Compare to Previous Period
Calculate changes vs previous 28 days:
- Clicks: +X% or -X%
- Impressions: +X% or -X%
- CTR: +X% or -X%
- Position: improved/declined

### Step 4: AI Analysis
Based on the data, provide insights:

**What's Working:**
- High CTR queries (> 5%)
- Improving positions
- Growing traffic pages

**Opportunities:**
- High impressions, low clicks (improve titles/descriptions)
- Position 4-10 queries (push to top 3)
- Declining pages needing refresh

**Concerns:**
- Significant position drops
- Declining CTR
- Indexing issues

### Step 5: Generate Report

Create report at `.ai/reports/analytics-{YYYY-MM-DD}.md`:

```markdown
# Analytics Report - {Date}

## Summary (Last 28 Days)

| Metric | Value | Change vs Prev |
|--------|-------|----------------|
| Clicks | X | +Y% |
| Impressions | X | +Y% |
| CTR | X% | +Y% |
| Avg Position | X | +/-Y |

## Top Queries

| Query | Clicks | Impressions | CTR | Position |
|-------|--------|-------------|-----|----------|
| [query 1] | X | X | X% | X |
| ... | ... | ... | ... | ... |

## Top Pages

| Page | Clicks | Impressions | CTR | Position |
|------|--------|-------------|-----|----------|
| /page-1 | X | X | X% | X |
| ... | ... | ... | ... | ... |

## Opportunities (High Impressions, Low CTR)

| Query | Impressions | CTR | Recommendation |
|-------|-------------|-----|----------------|
| [query] | X | X% | Improve title/description |

## AI Insights

### What's Working
- [Insight 1]
- [Insight 2]

### Areas for Improvement
- [Issue 1 + recommended action]
- [Issue 2 + recommended action]

## Recommended Actions

1. **Priority 1:** [Action with expected impact]
2. **Priority 2:** [Action with expected impact]
3. **Priority 3:** [Action with expected impact]

## Next Report
Scheduled for: {date + 7 days}
```

### Fallback (No GSC)
If GSC is not configured:
1. Show setup instructions
2. Offer to run local SEO crawl instead (`/seo-audit`)
3. Note that GSC provides critical ranking data

## Output
Save report to: `.ai/reports/analytics-{date}.md`
Display summary in terminal.
