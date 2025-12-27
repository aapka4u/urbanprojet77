# Content Generation Command

Generate SEO-optimized content for a topic.

## Arguments
- `$1` - The topic or keyword to target (e.g., "terrassement jardin 77")

## STRICT OUTPUT RULES
- **NEVER** write directly to `content/` or `src/`
- **ALWAYS** write draft to `.ai/drafts/`
- **WAIT** for human approval before moving content

## Instructions

### Step 1: Keyword Research (Free Tools)
Research the topic using available sources:
1. Check existing content in `content/` for related pages
2. Review GSC data (if available) for related queries
3. Use Google autocomplete suggestions (mentally)
4. Consider "People also ask" questions

### Step 2: Determine Content Type
Based on the topic, select appropriate template:
- **Service page**: `.ai/templates/service-page.md`
- **Location page**: `.ai/templates/location-page.md`
- **Blog post**: `.ai/templates/blog-post.md`

### Step 3: Generate Content
Follow the selected template and create content with:

**Frontmatter:**
```yaml
---
title: "[Keyword] en Seine-et-Marne (77) | URBAN PROJET 77"
slug: "[keyword-lowercase-with-hyphens]"
description: "[140-160 char description with CTA]"
keywords:
  - "[primary keyword] 77"
  - "[primary keyword] Seine-et-Marne"
  - "[secondary keyword]"
schema: "Service"
lastUpdated: "[YYYY-MM-DD]"
---
```

**Content Requirements:**
- H1 with primary keyword + "77" or "Seine-et-Marne"
- 800-1500 words
- 2+ internal links to existing pages
- CTA to /contact
- Mention local cities (Chamigny, Meaux, Coulommiers, Provins)

### Step 4: Quality Check
Before presenting, verify:
- [ ] Title < 60 characters
- [ ] Description 140-160 characters
- [ ] Word count > 800
- [ ] Keywords include "77" or "Seine-et-Marne"
- [ ] At least 2 internal links
- [ ] CTA to /contact present
- [ ] No duplicate content with existing pages

### Step 5: Save Draft
Write to: `.ai/drafts/{slug}.md`

### Step 6: Present for Approval
Show to user:
1. Full draft content
2. Suggested file location: `content/services/{slug}.md` or `content/locations/{slug}.md`
3. SEO metadata preview (title, description)
4. Internal links included

**Ask:** "Approve this content? If yes, I'll move it to the content directory."

## Example Usage
```
/content-generate terrassement jardin 77
/content-generate paysagiste Meaux
/content-generate VRD lotissement Seine-et-Marne
```

## Output Location
Draft: `.ai/drafts/{slug}.md`
Final (after approval): `content/services/{slug}.md` or `content/locations/{slug}.md`
