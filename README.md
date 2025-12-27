# URBAN PROJET 77 - Website

Professional website for URBAN PROJET 77, a bureau d'étude VRD & Paysagiste based in Chamigny, Seine-et-Marne (77).

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# Edit .env.local with your credentials

# Start development server
npm run dev

# Build for production
npm run build

# Deploy to Hostinger
npm run deploy
```

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [Deployment](#deployment)
- [Documentation](#documentation)
- [Troubleshooting](#troubleshooting)

## ✨ Features

### Core Features
- ✅ **Next.js 14** with static export (works on Hostinger shared hosting)
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS** for styling
- ✅ **Mobile-first** responsive design
- ✅ **SEO optimized** with local SEO focus (Seine-et-Marne, Chamigny)
- ✅ **GDPR compliant** cookie consent banner
- ✅ **Google Analytics 4** integration (with consent)
- ✅ **Contact form** with PHP backend

### Conversion Optimization
- ✅ Multiple CTA paths (phone, email, WhatsApp, contact form)
- ✅ Mobile sticky CTA bar
- ✅ Trust signals (testimonials, stats, certifications)
- ✅ Social proof elements
- ✅ Google Business Profile integration

### Performance
- ✅ Image optimization pipeline
- ✅ Font optimization (Inter with subsetting)
- ✅ Code splitting and lazy loading
- ✅ Core Web Vitals optimization

### SEO Features
- ✅ LocalBusiness JSON-LD schema
- ✅ Service schema markup
- ✅ Breadcrumb schema
- ✅ Sitemap generation
- ✅ Robots.txt
- ✅ Meta tags optimization
- ✅ Open Graph tags
- ✅ Twitter cards

## 📁 Project Structure

```
urbanprojet77/
├── src/
│   ├── app/                    # Next.js pages (App Router)
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   ├── contact/            # Contact page
│   │   ├── [slug]/             # Dynamic content pages
│   │   └── globals.css          # Global styles
│   ├── components/             # React components
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Footer.tsx          # Site footer
│   │   ├── ContactForm.tsx     # Contact form
│   │   ├── MobileStickyCTA.tsx # Mobile CTA bar
│   │   ├── CTAGrid.tsx         # CTA grid component
│   │   ├── TrustSignals.tsx    # Trust signals
│   │   ├── SocialProof.tsx     # Social proof
│   │   ├── ConsentBanner.tsx   # GDPR consent
│   │   └── GoogleAnalytics.tsx  # GA4 integration
│   ├── lib/                    # Utilities
│   │   ├── constants.ts        # Business constants
│   │   ├── seo.ts              # SEO utilities
│   │   ├── analytics.ts        # Analytics functions
│   │   └── content.ts          # Content utilities
│   └── hooks/                  # React hooks
│       └── useConsent.ts       # Consent management
├── content/                    # Markdown content
│   ├── services/               # Service pages
│   ├── locations/              # Location pages
│   ├── realisations/           # Project showcases
│   ├── testimonials.json       # Client testimonials
│   └── social-proof.json       # Social proof data
├── public/                     # Static assets
│   ├── images/                 # Image assets
│   ├── api/                    # PHP endpoints
│   │   └── contact.php         # Contact form handler
│   ├── robots.txt              # SEO robots file
│   └── sitemap.xml             # SEO sitemap
├── scripts/                    # Build/deploy scripts
│   ├── deploy-sftp.mjs         # SFTP deployment
│   ├── optimize-images.mjs     # Image optimization
│   ├── generate-sitemap.mjs    # Sitemap generation
│   └── pre-deploy-qa.mjs       # QA checks
├── .env.local                  # Environment variables (gitignored)
├── next.config.js              # Next.js config
├── tailwind.config.js          # Tailwind config
└── tsconfig.json               # TypeScript config
```

## 🛠️ Getting Started

### Prerequisites

- **Node.js** 18+ or 20+
- **npm** or **yarn**
- **Hostinger** hosting account with SFTP access

### Installation

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd urbanprojet77
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` with your credentials:
   ```bash
   # Hostinger SFTP
   HOSTINGER_SFTP_HOST=ftp.urbanprojet77.com
   HOSTINGER_SFTP_USER=your-username
   HOSTINGER_SFTP_PASSWORD=your-password
   HOSTINGER_SFTP_PORT=21
   HOSTINGER_REMOTE_PATH=/public_html
   
   # Google Analytics
   NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
   
   # Google Maps (optional)
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-api-key
   
   # Site URL
   NEXT_PUBLIC_SITE_URL=https://urbanprojet77.com
   ```

4. **Update business information**
   
   Edit `src/lib/constants.ts`:
   ```typescript
   export const BUSINESS = {
     // ... existing fields
     phone: '09 51 68 80 67',
     whatsappPhone: '06 XX XX XX XX', // Optional: mobile number for WhatsApp
     email: 'contact@urbanprojet77.com',
     siret: 'XXX XXX XXX', // Add your SIRET
   };
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```
   
   Visit `http://localhost:3000`

## 💻 Development

### Available Scripts

```bash
# Development
npm run dev              # Start dev server (localhost:3000)
npm run build            # Build for production
npm run export           # Build static export

# Deployment
npm run deploy           # Build + QA + deploy to Hostinger
npm run deploy:force     # Deploy without QA checks
npm run rollback         # Rollback to previous version

# Quality Assurance
npm run qa               # Run pre-deploy QA checks

# SEO Tools
npm run sitemap          # Generate sitemap.xml
npm run seo:crawl        # Crawl site for SEO issues
npm run seo:report       # Generate SEO report
npm run gsc:fetch        # Fetch Google Search Console data

# Content Management
npm run extract          # Extract content from current site
npm run discover         # Discover Hostinger capabilities
```

### Development Workflow

1. **Make changes** to components or pages
2. **Test locally** with `npm run dev`
3. **Run QA checks** before deploying: `npm run qa`
4. **Deploy** when ready: `npm run deploy`

### Code Style

- **TypeScript** for all new files
- **ESLint** for linting (if configured)
- **Prettier** for formatting (if configured)
- **Tailwind CSS** for styling
- **Functional components** with hooks

## 🚀 Deployment

### Prerequisites

- SFTP credentials from Hostinger
- Environment variables configured
- Site built successfully (`npm run build`)

### Deploy Process

```bash
npm run deploy
```

This will:
1. Build the Next.js site (`npm run build`)
2. Run QA checks (`npm run qa`)
3. Upload files via SFTP
4. Create backup of current site
5. Deploy atomically (zero downtime)
6. Keep last 3 backups for rollback

### Rollback

If something goes wrong:

```bash
npm run rollback
```

This restores the previous version from backup.

### Manual Deployment

If you need to deploy manually:

1. Build the site:
   ```bash
   npm run build
   ```

2. Upload `out/` directory contents to Hostinger `public_html/`

3. Ensure `.htaccess` is uploaded

## 📚 Documentation

- **[SETUP.md](./SETUP.md)** - Detailed setup guide
- **[QUICK_START.md](./QUICK_START.md)** - Quick start guide
- **[COMPONENTS.md](./COMPONENTS.md)** - Component documentation
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment guide
- **[ENVIRONMENT.md](./ENVIRONMENT.md)** - Environment variables
- **[API.md](./API.md)** - API/utilities documentation
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Common issues
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Development guidelines

## 🐛 Troubleshooting

### Common Issues

**Build fails:**
- Clear cache: `rm -rf .next out node_modules`
- Reinstall: `npm install`
- Check Node version: `node -v` (should be 18+)

**SFTP connection fails:**
- Verify credentials in `.env.local`
- Check Hostinger hPanel for correct host/port
- Ensure firewall allows SFTP connections

**Images not loading:**
- Check image paths in `public/images/`
- Verify image optimization script ran
- Check browser console for 404 errors

**GA4 not tracking:**
- Verify `NEXT_PUBLIC_GA4_MEASUREMENT_ID` is set
- Check consent banner (user must accept cookies)
- Verify GA4 property is configured correctly

See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for more details.

## 🔒 Security & Privacy

- **GDPR Compliant**: Cookie consent banner implemented
- **Environment Variables**: Sensitive data stored in `.env.local` (gitignored)
- **HTTPS**: Enforced via `.htaccess`
- **No API Keys in Code**: All keys stored in environment variables

## 📊 Analytics

- **Google Analytics 4**: Integrated with consent management
- **Conversion Tracking**: Form submissions, phone clicks, email clicks
- **Event Tracking**: CTA clicks, page views, service views

## 🌐 SEO

- **Local SEO**: Optimized for Seine-et-Marne (77)
- **Structured Data**: LocalBusiness, Service, BreadcrumbList schemas
- **Meta Tags**: Optimized titles, descriptions, Open Graph
- **Sitemap**: Auto-generated sitemap.xml
- **Robots.txt**: Configured for search engines

## 📝 License

ISC License - See LICENSE file for details

## 👥 Support

For issues or questions:
- Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- Review [SETUP.md](./SETUP.md) for setup issues
- Contact: contact@urbanprojet77.com

---

**Built with ❤️ for URBAN PROJET 77**
