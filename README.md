# URBAN PROJET 77 - Website Migration Project

Migration from Hostinger Website Builder to Next.js with SFTP deployment.

## Project Structure

```
urbanprojet77/
├── scripts/
│   ├── discover-hostinger-capabilities.mjs    # Hosting discovery
│   ├── migrate-urbanprojet77.mjs              # Content extraction
│   └── deploy-sftp.mjs                        # SFTP deployment
├── src/
│   ├── app/                                   # Next.js pages
│   ├── components/                            # React components
│   └── lib/                                   # Utilities
├── public/
│   ├── images/                                # Static images
│   └── api/
│       └── contact.php                        # Contact form handler
└── migration-data/                            # Extracted content
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.local.example` to `.env.local` and fill in your Hostinger credentials:

```bash
cp .env.local.example .env.local
```

### 3. Discover Hosting Capabilities

```bash
npm run discover
```

### 4. Extract Content from Current Site

```bash
npm run extract
```

This will scrape `urbanprojet77.com` and extract all content to `migration-data/`.

### 5. Development

```bash
npm run dev
```

### 6. Build

```bash
npm run build
```

### 7. Deploy to Hostinger

```bash
npm run deploy
```

### 8. Rollback (if needed)

```bash
npm run rollback
```

## Features

- ✅ Next.js static export (works on Hostinger shared hosting)
- ✅ Atomic SFTP deployment with rollback
- ✅ Local SEO optimization (Seine-et-Marne, Chamigny)
- ✅ Contact form with PHP backend
- ✅ Clean URLs with .htaccess
- ✅ Fixed broken navigation links
- ✅ LocalBusiness JSON-LD schema

## Migration Status

- [x] Project setup
- [ ] Content extraction
- [ ] Next.js scaffold
- [ ] SEO implementation
- [ ] Contact form
- [ ] Deployment setup
- [ ] Production deploy

## Notes

- The site uses Next.js static export (no server runtime)
- Deployment is via SFTP to Hostinger `public_html/`
- Contact form uses PHP endpoint (works on Hostinger)
- All SEO fixes are built into the new structure

