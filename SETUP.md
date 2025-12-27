# Setup Guide - URBAN PROJET 77 Migration

## ✅ Project Setup Complete

The project structure has been created with all necessary files. Follow these steps to complete the setup:

## Step 1: Install Dependencies

```bash
npm install
```

This will install:
- Next.js 14+
- React 18
- TypeScript
- Playwright (for content extraction)
- SSH2-SFTP-Client (for deployment)

## Step 2: Configure Environment Variables

Create `.env.local` file in the project root:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and fill in your Hostinger credentials:

```bash
# Hostinger SFTP Configuration
HOSTINGER_SFTP_HOST=ftp.urbanprojet77.com
HOSTINGER_SFTP_USER=your-username
HOSTINGER_SFTP_PASSWORD=your-password
HOSTINGER_SFTP_PORT=21
HOSTINGER_REMOTE_PATH=/public_html

# Hostinger API (for discovery)
HOSTINGER_API_TOKEN=ZfavAvZUAqx36TpkKQeq7lLrWCzPVYLYk9XSh57P13bdf8d9

# Contact Form
HOSTINGER_CONTACT_EMAIL=contact@urbanprojet77.com

# Site URL
NEXT_PUBLIC_SITE_URL=https://urbanprojet77.com
```

**Important:** Get your SFTP credentials from Hostinger hPanel:
1. Log into hPanel
2. Go to Websites → urbanprojet77.com → Manage
3. Find FTP/SFTP credentials section
4. Copy host, username, password, and port

## Step 3: Discover Hosting Capabilities (Optional)

```bash
npm run discover
```

This will check your Hostinger hosting capabilities and save a report to `migration-data/hostinger-capabilities.json`.

## Step 4: Extract Content from Current Site

```bash
npm run extract
```

This will:
- Scrape all pages from `urbanprojet77.com`
- Extract text, images, menu structure
- Save everything to `migration-data/urbanprojet77/`
- Generate structured JSON files

**Note:** This requires Playwright browsers. If prompted, run:
```bash
npx playwright install
```

## Step 5: Review Extracted Content

After extraction, review:
- `migration-data/urbanprojet77/pages.json` - All page content
- `migration-data/urbanprojet77/menu-structure.json` - Navigation structure
- `migration-data/urbanprojet77/site-metadata.json` - Site metadata

Update business information in `src/lib/constants.ts`:
- Phone number
- SIRET number
- Any missing business details

## Step 6: Customize Content (Optional)

Edit pages in `src/app/` to match your extracted content or improve SEO:
- `src/app/page.tsx` - Homepage
- `src/app/amenagements-paysagers-vrd/page.tsx` - VRD page
- `src/app/conception-maisons/page.tsx` - Maisons page
- `src/app/contact/page.tsx` - Contact page

## Step 7: Development

Start the development server:

```bash
npm run dev
```

Visit `http://localhost:3000` to preview your site.

## Step 8: Build

Build the static site:

```bash
npm run build
```

This creates the `out/` directory with all static files ready for deployment.

## Step 9: Deploy to Hostinger

**Before first deploy:**
1. Backup your current site in Hostinger hPanel
2. Ensure SFTP credentials are correct in `.env.local`

**Deploy:**

```bash
npm run deploy
```

This will:
1. Build the Next.js site
2. Upload to Hostinger via SFTP
3. Create a backup of the current site
4. Perform atomic deployment (rename strategy)
5. Keep last 3 backups for rollback

## Step 10: Rollback (if needed)

If something goes wrong:

```bash
npm run rollback
```

This restores the previous version from backup.

## Project Structure

```
urbanprojet77/
├── scripts/
│   ├── discover-hostinger-capabilities.mjs    # Hosting discovery
│   ├── migrate-urbanprojet77.mjs              # Content extraction
│   ├── deploy-sftp.mjs                        # SFTP deployment
│   └── hostinger-api-client.mjs               # API client
├── src/
│   ├── app/                                   # Next.js pages
│   │   ├── layout.tsx
│   │   ├── page.tsx                           # Homepage
│   │   ├── amenagements-paysagers-vrd/
│   │   ├── conception-maisons/
│   │   ├── contact/
│   │   ├── mentions-legales/
│   │   └── politique-confidentialite/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── ContactForm.tsx
│   └── lib/
│       ├── constants.ts                       # Business info
│       └── seo.ts                             # SEO utilities
├── public/
│   ├── api/
│   │   └── contact.php                        # Contact form handler
│   └── .htaccess                              # Apache config
└── migration-data/                            # Extracted content
```

## Features Implemented

✅ Next.js static export (works on Hostinger shared hosting)
✅ Atomic SFTP deployment with rollback
✅ Local SEO optimization (Seine-et-Marne, Chamigny)
✅ Contact form with PHP backend
✅ Clean URLs with .htaccess
✅ Fixed navigation (no broken links)
✅ LocalBusiness JSON-LD schema
✅ Mobile responsive design
✅ SEO metadata system

## Next Steps

1. **Extract content** from current site: `npm run extract`
2. **Review and customize** content in `src/app/` pages
3. **Update business info** in `src/lib/constants.ts` (phone, SIRET)
4. **Test locally**: `npm run dev`
5. **Deploy**: `npm run deploy`

## Troubleshooting

### MCP Issues
If Hostinger MCP is not working, the project uses direct API calls and SFTP, so MCP is optional.

### SFTP Connection Issues
- Verify credentials in `.env.local`
- Check Hostinger hPanel for correct SFTP host/port
- Ensure firewall allows SFTP connections

### Build Issues
- Ensure Node.js version is 18+ or 20+
- Clear `.next` and `out` directories: `rm -rf .next out`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Deployment Issues
- Check SFTP credentials
- Verify `out/` directory exists after build
- Check Hostinger file permissions

## Support

For issues or questions, refer to:
- README.md - Project overview
- Hostinger documentation - SFTP setup
- Next.js documentation - Static export

