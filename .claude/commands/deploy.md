# Deploy Command

Build and deploy website to Hostinger via SFTP.

## Pre-Deploy QA Checklist (MUST PASS)

### Build Check
- [ ] `npm run build` succeeds without errors
- [ ] No TypeScript errors
- [ ] `out/` directory created with content

### Content Check
- [ ] All pages have `<title>` tag
- [ ] All pages have meta description
- [ ] All pages have H1
- [ ] No broken internal links
- [ ] sitemap.xml exists in `out/`
- [ ] robots.txt exists in `out/`

### SEO Check
- [ ] LocalBusiness schema on homepage
- [ ] Service schema on service pages
- [ ] Canonical URLs set correctly
- [ ] No duplicate titles or descriptions

## Deploy Steps

### Step 1: Run Build
```bash
npm run build
```
If build fails → STOP and report errors.

### Step 2: Run QA Checks
```bash
npm run qa
```
If QA fails → STOP and report issues with fixes.

### Step 3: Show Changes
Display summary of changes since last deploy:
```bash
git log --oneline -10
git diff --stat HEAD~1
```

### Step 4: Confirm Deployment
**ASK USER:** "Ready to deploy to production? This will update https://urbanprojet77.com [y/N]"

If user confirms, proceed. If not, stop.

### Step 5: Execute Deploy
```bash
node scripts/deploy-sftp.mjs
```

### Step 6: Verify Deployment
After deployment:
1. Check https://urbanprojet77.com returns 200
2. Verify homepage loads correctly
3. Check a few internal links work

### Step 7: Log Deployment
Append to `.ai/logs/deployments.log`:
```
[YYYY-MM-DD HH:MM] Deployed successfully
- Git commit: {hash}
- QA status: PASS
- User: {who approved}
```

## Rollback (If Needed)
If something goes wrong:
```bash
npm run rollback
```
This restores the previous deployment from backup.

## Important Notes
- Never deploy without QA passing
- Always get user confirmation before deploying
- Keep deployment logs for reference
- Backups are kept for last 3 deployments

## Quick Deploy (Skip QA - Use with Caution)
Only use if QA issues are known and accepted:
```bash
npm run deploy:force
```
