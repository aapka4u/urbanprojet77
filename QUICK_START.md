# Quick Start Guide - URBAN PROJET 77

## 🚀 Setup Complete!

Your project is ready. Follow these steps:

## 1. Install Dependencies

```bash
npm install
```

**Note:** If you encounter permission errors, try:
```bash
sudo npm install
```

Or install without sudo (recommended):
```bash
npm install --prefix .
```

## 2. Configure Environment

Create `.env.local` file:

```bash
# Copy the template (if .env.local.example exists)
cp .env.local.example .env.local

# Or create manually
touch .env.local
```

Add your Hostinger SFTP credentials:

```bash
HOSTINGER_SFTP_HOST=ftp.urbanprojet77.com
HOSTINGER_SFTP_USER=your-username-here
HOSTINGER_SFTP_PASSWORD=your-password-here
HOSTINGER_SFTP_PORT=21
HOSTINGER_REMOTE_PATH=/public_html
HOSTINGER_API_TOKEN=ZfavAvZUAqx36TpkKQeq7lLrWCzPVYLYk9XSh57P13bdf8d9
HOSTINGER_CONTACT_EMAIL=contact@urbanprojet77.com
NEXT_PUBLIC_SITE_URL=https://urbanprojet77.com
```

**Get SFTP credentials from Hostinger:**
1. Log into hPanel: https://hpanel.hostinger.com
2. Go to: Websites → urbanprojet77.com → Manage
3. Find "FTP" or "File Manager" section
4. Copy host, username, password, port

## 3. Extract Current Site Content (Optional but Recommended)

```bash
npm run extract
```

This scrapes `urbanprojet77.com` and extracts all content to `migration-data/`.

**First time?** Install Playwright browsers:
```bash
npx playwright install
```

## 4. Update Business Information

Edit `src/lib/constants.ts` and add:
- Phone number
- SIRET number
- Any missing business details

## 5. Test Locally

```bash
npm run dev
```

Visit: http://localhost:3000

## 6. Build

```bash
npm run build
```

This creates the `out/` directory with static files.

## 7. Deploy to Hostinger

```bash
npm run deploy
```

**What happens:**
1. Builds the site
2. Uploads via SFTP
3. Backs up current site
4. Deploys atomically
5. Keeps 3 backups for rollback

## 8. Rollback (if needed)

```bash
npm run rollback
```

## 📁 Project Structure

```
urbanprojet77/
├── scripts/              # Automation scripts
├── src/                  # Next.js source code
│   ├── app/             # Pages
│   ├── components/      # React components
│   └── lib/             # Utilities
├── public/              # Static files
│   ├── api/            # PHP endpoints
│   └── .htaccess       # Apache config
└── migration-data/      # Extracted content
```

## ✅ What's Included

- ✅ Next.js static export
- ✅ Atomic SFTP deployment
- ✅ Local SEO (Seine-et-Marne optimization)
- ✅ Contact form (PHP backend)
- ✅ Clean URLs (.htaccess)
- ✅ Fixed navigation
- ✅ LocalBusiness schema
- ✅ Mobile responsive

## 🐛 Troubleshooting

**npm install fails?**
- Try: `npm install --legacy-peer-deps`
- Or: `npm install --force`

**SFTP connection fails?**
- Verify credentials in `.env.local`
- Check Hostinger hPanel for correct host/port
- Ensure firewall allows SFTP

**Build fails?**
- Clear cache: `rm -rf .next out node_modules`
- Reinstall: `npm install`
- Check Node version: `node -v` (should be 18+)

## 📚 Documentation

- `README.md` - Full project documentation
- `SETUP.md` - Detailed setup guide
- `QUICK_START.md` - This file

## 🎯 Next Steps

1. ✅ Install dependencies
2. ✅ Configure `.env.local`
3. ✅ Extract content (optional)
4. ✅ Update business info
5. ✅ Test locally
6. ✅ Deploy!

---

**Ready to deploy?** Run `npm run deploy` after configuring `.env.local`!

