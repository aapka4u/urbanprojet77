# Deployment Guide

Complete guide for deploying URBAN PROJET 77 website to Hostinger.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Pre-Deployment Checklist](#pre-deployment-checklist)
- [Deployment Process](#deployment-process)
- [Post-Deployment](#post-deployment)
- [Rollback](#rollback)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required

- ✅ Hostinger hosting account
- ✅ SFTP credentials (host, username, password, port)
- ✅ Environment variables configured (`.env.local`)
- ✅ Node.js 18+ installed locally
- ✅ Site builds successfully (`npm run build`)

### Optional

- Google Analytics 4 property (for tracking)
- Google Maps API key (for enhanced maps)

---

## Pre-Deployment Checklist

Before deploying, ensure:

- [ ] **Environment variables** are configured in `.env.local`
- [ ] **Business information** is updated in `src/lib/constants.ts`
  - Phone number
  - Email address
  - SIRET number (if available)
  - WhatsApp phone (if using WhatsApp CTAs)
- [ ] **Content** is reviewed and finalized
- [ ] **Images** are optimized (run `node scripts/optimize-images.mjs`)
- [ ] **Local build** succeeds (`npm run build`)
- [ ] **QA checks** pass (`npm run qa`)
- [ ] **Backup** of current site is created (via Hostinger hPanel)

---

## Deployment Process

### Automated Deployment

The recommended way to deploy:

```bash
npm run deploy
```

This command:
1. **Builds** the Next.js site (`npm run build`)
2. **Runs QA checks** (`npm run qa`)
3. **Uploads** files via SFTP to Hostinger
4. **Creates backup** of current site
5. **Deploys atomically** (zero downtime)
6. **Keeps backups** (last 3 versions)

### Deployment Steps Breakdown

#### 1. Build Phase

```bash
npm run build
```

Creates:
- `out/` directory with static files
- Optimized JavaScript bundles
- CSS files
- Image assets
- `sitemap.xml`
- `robots.txt`

#### 2. QA Phase

```bash
npm run qa
```

Checks:
- ✅ Build output exists
- ✅ Required files present
- ✅ No broken internal links
- ✅ Meta tags present
- ✅ Images exist

#### 3. Upload Phase

The deployment script:
- Connects to Hostinger via SFTP
- Creates backup directory: `backups/YYYY-MM-DD_HH-MM-SS/`
- Uploads `out/` contents to `public_html/`
- Preserves existing `.htaccess` if present

#### 4. Atomic Deployment

Uses rename strategy for zero downtime:
- Uploads to temporary directory
- Renames current site to backup
- Renames new site to live
- Cleans up old backups (keeps last 3)

---

## Environment Variables

Required in `.env.local`:

```bash
# Hostinger SFTP Configuration
HOSTINGER_SFTP_HOST=ftp.urbanprojet77.com
HOSTINGER_SFTP_USER=your-username
HOSTINGER_SFTP_PASSWORD=your-password
HOSTINGER_SFTP_PORT=21
HOSTINGER_REMOTE_PATH=/public_html

# Optional: Google Analytics
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX

# Optional: Google Maps API
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-api-key

# Site URL
NEXT_PUBLIC_SITE_URL=https://urbanprojet77.com
```

### Getting SFTP Credentials

1. Log into Hostinger hPanel: https://hpanel.hostinger.com
2. Go to: **Websites** → **urbanprojet77.com** → **Manage**
3. Find **FTP** or **File Manager** section
4. Copy:
   - FTP Host
   - FTP Username
   - FTP Password
   - FTP Port (usually 21)

---

## Post-Deployment

### Verification Steps

1. **Check site loads**: Visit https://urbanprojet77.com
2. **Test navigation**: Click through all menu items
3. **Test contact form**: Submit a test message
4. **Check mobile**: Test on mobile device
5. **Verify analytics**: Check GA4 real-time reports
6. **Test CTAs**: Click phone, email, WhatsApp buttons

### Common Checks

- ✅ Homepage loads correctly
- ✅ All pages accessible
- ✅ Images load properly
- ✅ Contact form works
- ✅ Mobile menu functions
- ✅ Sticky CTA appears on mobile
- ✅ Google Maps displays
- ✅ No console errors

---

## Rollback

If something goes wrong, rollback to previous version:

```bash
npm run rollback
```

### Manual Rollback

If automated rollback fails:

1. **Via Hostinger hPanel:**
   - Go to File Manager
   - Navigate to `backups/`
   - Find latest backup directory
   - Copy contents back to `public_html/`

2. **Via SFTP:**
   ```bash
   # Connect via SFTP client
   # Navigate to backups/ directory
   # Download latest backup
   # Upload to public_html/
   ```

### Backup Retention

- Last **3 backups** are kept automatically
- Older backups are deleted
- Backup format: `backups/YYYY-MM-DD_HH-MM-SS/`

---

## Force Deployment

If you need to deploy without QA checks:

```bash
npm run deploy:force
```

**Warning:** Only use if you're certain the build is correct.

---

## Troubleshooting

### SFTP Connection Failed

**Error:** `ECONNREFUSED` or `ETIMEDOUT`

**Solutions:**
1. Verify SFTP credentials in `.env.local`
2. Check Hostinger hPanel for correct host/port
3. Ensure firewall allows SFTP connections
4. Try different SFTP port (21, 22, or 990)

### Upload Failed

**Error:** `Permission denied` or `Access denied`

**Solutions:**
1. Verify SFTP user has write permissions
2. Check `HOSTINGER_REMOTE_PATH` is correct (`/public_html`)
3. Ensure directory exists on server
4. Contact Hostinger support if issue persists

### Build Failed

**Error:** Build errors or missing dependencies

**Solutions:**
1. Clear cache: `rm -rf .next out node_modules`
2. Reinstall: `npm install`
3. Check Node version: `node -v` (should be 18+)
4. Review build errors in console

### Site Not Loading After Deploy

**Possible Causes:**
1. `.htaccess` not uploaded
2. Wrong remote path
3. File permissions incorrect
4. PHP version incompatible

**Solutions:**
1. Verify `.htaccess` exists in `public_html/`
2. Check file permissions (644 for files, 755 for directories)
3. Verify PHP version in Hostinger hPanel (7.4+)
4. Check Hostinger error logs

### Images Not Loading

**Solutions:**
1. Verify images exist in `public/images/`
2. Check image paths in code
3. Ensure images uploaded to server
4. Check browser console for 404 errors

### Contact Form Not Working

**Solutions:**
1. Verify `public/api/contact.php` exists
2. Check PHP is enabled on Hostinger
3. Verify email configuration in PHP file
4. Test PHP file directly: `https://urbanprojet77.com/api/contact.php`

---

## Deployment Script Details

### Script Location

`scripts/deploy-sftp.mjs`

### Features

- ✅ Atomic deployment (zero downtime)
- ✅ Automatic backups
- ✅ Rollback support
- ✅ Progress logging
- ✅ Error handling
- ✅ Backup cleanup

### Script Flow

```
1. Pre-deploy checks
   ├─ Verify .env.local exists
   ├─ Verify build output exists
   └─ Verify SFTP credentials

2. Connect to SFTP
   ├─ Test connection
   └─ Verify remote path exists

3. Create backup
   ├─ Create backup directory
   ├─ Copy current site to backup
   └─ Verify backup created

4. Upload new site
   ├─ Upload all files from out/
   ├─ Preserve .htaccess
   └─ Set file permissions

5. Atomic switch
   ├─ Rename current to backup
   └─ Rename new to live

6. Cleanup
   ├─ Remove old backups (keep last 3)
   └─ Close SFTP connection
```

---

## Best Practices

### Before Each Deployment

1. ✅ Test locally (`npm run dev`)
2. ✅ Run QA checks (`npm run qa`)
3. ✅ Review changes
4. ✅ Backup current site
5. ✅ Deploy during low-traffic hours (if possible)

### After Each Deployment

1. ✅ Verify site loads
2. ✅ Test critical paths (contact form, CTAs)
3. ✅ Check mobile experience
4. ✅ Monitor analytics
5. ✅ Check error logs

### Regular Maintenance

- **Weekly**: Review analytics, check for errors
- **Monthly**: Update dependencies, optimize images
- **Quarterly**: Review SEO performance, update content

---

## Advanced: Custom Deployment

### Custom SFTP Script

If you need custom deployment logic:

1. Copy `scripts/deploy-sftp.mjs`
2. Modify as needed
3. Create new npm script in `package.json`:
   ```json
   "deploy:custom": "node scripts/deploy-custom.mjs"
   ```

### CI/CD Integration

For automated deployments:

1. Set up GitHub Actions or similar
2. Store SFTP credentials as secrets
3. Trigger on push to main branch
4. Run `npm run deploy` in CI/CD pipeline

---

## Support

For deployment issues:
- Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- Review Hostinger documentation
- Contact Hostinger support for SFTP issues

---

**Last Updated:** 2025-01-XX

