# Environment Variables

Complete guide to environment variables used in URBAN PROJET 77 website.

## Table of Contents

- [Setup](#setup)
- [Required Variables](#required-variables)
- [Optional Variables](#optional-variables)
- [Development vs Production](#development-vs-production)
- [Security](#security)

---

## Setup

### Create Environment File

Create `.env.local` in the project root:

```bash
cp .env.local.example .env.local
```

Or create manually:

```bash
touch .env.local
```

### File Location

```
urbanprojet77/
├── .env.local          # Your local environment (gitignored)
├── .env.local.example  # Template (committed to git)
└── ...
```

**Important:** `.env.local` is gitignored - never commit it!

---

## Required Variables

### Hostinger SFTP Configuration

Required for deployment:

```bash
# SFTP Host
HOSTINGER_SFTP_HOST=ftp.urbanprojet77.com

# SFTP Username
HOSTINGER_SFTP_USER=your-username

# SFTP Password
HOSTINGER_SFTP_PASSWORD=your-password

# SFTP Port (usually 21)
HOSTINGER_SFTP_PORT=21

# Remote path on server
HOSTINGER_REMOTE_PATH=/public_html
```

**How to get these:**
1. Log into Hostinger hPanel
2. Go to Websites → urbanprojet77.com → Manage
3. Find FTP/SFTP section
4. Copy credentials

---

### Site URL

```bash
# Public site URL
NEXT_PUBLIC_SITE_URL=https://urbanprojet77.com
```

**Usage:**
- Canonical URLs
- Open Graph tags
- Sitemap generation
- Internal link generation

---

## Optional Variables

### Google Analytics 4

```bash
# GA4 Measurement ID
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
```

**How to get:**
1. Create GA4 property in Google Analytics
2. Go to Admin → Data Streams
3. Copy Measurement ID (format: `G-XXXXXXXXXX`)

**Behavior:**
- If not set: Analytics won't initialize
- If set: Analytics initializes after user consent

---

### Google Maps API Key

```bash
# Google Maps API Key (optional)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-api-key-here
```

**How to get:**
1. Go to Google Cloud Console
2. Create project or select existing
3. Enable Maps JavaScript API
4. Create API key
5. Restrict key to your domain

**Note:** Currently not required - site uses standard embed without API key. This is for future enhancement.

---

### Contact Form Email

```bash
# Email for contact form submissions
HOSTINGER_CONTACT_EMAIL=contact@urbanprojet77.com
```

**Usage:**
- Contact form PHP handler (`public/api/contact.php`)
- Email notifications

---

### Hostinger API Token

```bash
# Hostinger API token (for discovery script)
HOSTINGER_API_TOKEN=your-api-token
```

**Usage:**
- `npm run discover` script
- Hostinger API client

**How to get:**
1. Log into Hostinger
2. Go to API section
3. Generate API token

**Note:** Optional - only needed for discovery script.

---

## Development vs Production

### Development (`.env.local`)

Used for local development:

```bash
# Development settings
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-DEV-XXXXXX  # Optional: dev GA4 property
```

### Production

Set in Hostinger environment or deployment script:

```bash
# Production settings
NEXT_PUBLIC_SITE_URL=https://urbanprojet77.com
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-PROD-XXXXXX
```

---

## Variable Naming

### Next.js Public Variables

Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser:

```bash
NEXT_PUBLIC_SITE_URL=https://urbanprojet77.com
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-key
```

**Access in code:**
```typescript
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
```

### Server-Only Variables

Variables without `NEXT_PUBLIC_` prefix are server-only:

```bash
HOSTINGER_SFTP_HOST=ftp.urbanprojet77.com
HOSTINGER_SFTP_PASSWORD=secret-password
```

**Access in code:**
```typescript
// Only in server-side code (API routes, server components)
const sftpHost = process.env.HOSTINGER_SFTP_HOST;
```

---

## Security

### ⚠️ Never Commit Secrets

**Gitignored files:**
- `.env.local`
- `.env.production`
- Any file containing secrets

**Safe to commit:**
- `.env.local.example` (template without real values)
- `.env.example` (template)

### Best Practices

1. **Use `.env.local`** for local development
2. **Never commit** `.env.local` to git
3. **Use templates** (`.env.local.example`) for documentation
4. **Rotate secrets** regularly
5. **Use different keys** for dev/prod

### Environment Variable Security

**Public Variables (`NEXT_PUBLIC_*`):**
- ✅ Safe for public values (site URL)
- ⚠️ Be careful with API keys (they're exposed to browser)
- ✅ GA4 Measurement ID is safe (public by design)

**Server Variables:**
- ✅ Safe for secrets (SFTP passwords, API tokens)
- ✅ Never exposed to browser
- ✅ Only accessible in server-side code

---

## Example `.env.local`

Complete example file:

```bash
# ============================================
# Hostinger SFTP Configuration (Required)
# ============================================
HOSTINGER_SFTP_HOST=ftp.urbanprojet77.com
HOSTINGER_SFTP_USER=u123456789
HOSTINGER_SFTP_PASSWORD=your-secure-password-here
HOSTINGER_SFTP_PORT=21
HOSTINGER_REMOTE_PATH=/public_html

# ============================================
# Site Configuration (Required)
# ============================================
NEXT_PUBLIC_SITE_URL=https://urbanprojet77.com

# ============================================
# Google Analytics (Optional)
# ============================================
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX

# ============================================
# Google Maps (Optional - for future enhancement)
# ============================================
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# ============================================
# Contact Form (Optional)
# ============================================
HOSTINGER_CONTACT_EMAIL=contact@urbanprojet77.com

# ============================================
# Hostinger API (Optional - for discovery)
# ============================================
HOSTINGER_API_TOKEN=your-api-token-here
```

---

## Verification

### Check Variables Are Loaded

In development:

```typescript
// In any component or page
console.log('Site URL:', process.env.NEXT_PUBLIC_SITE_URL);
console.log('GA4 ID:', process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID);
```

**Note:** Server-only variables won't be accessible in client components.

### Verify Deployment

After deployment, check:
1. Site loads correctly
2. Analytics tracking works (if GA4 configured)
3. Contact form sends emails (if email configured)
4. Maps display (if API key configured)

---

## Troubleshooting

### Variables Not Loading

**Issue:** `process.env.VARIABLE_NAME` is `undefined`

**Solutions:**
1. Check variable name spelling
2. Verify `.env.local` exists in project root
3. Restart dev server (`npm run dev`)
4. Check variable has `NEXT_PUBLIC_` prefix for client-side access

### Wrong Values

**Issue:** Variables have wrong values

**Solutions:**
1. Check `.env.local` file
2. Verify no typos
3. Restart dev server
4. Clear Next.js cache: `rm -rf .next`

### Production Variables

**Issue:** Production site uses wrong values

**Solutions:**
1. Check deployment script sets environment variables
2. Verify Hostinger environment configuration
3. Check build output for correct values

---

## Reference

### All Variables Summary

| Variable | Required | Public | Description |
|----------|----------|--------|-------------|
| `HOSTINGER_SFTP_HOST` | ✅ | ❌ | SFTP server hostname |
| `HOSTINGER_SFTP_USER` | ✅ | ❌ | SFTP username |
| `HOSTINGER_SFTP_PASSWORD` | ✅ | ❌ | SFTP password |
| `HOSTINGER_SFTP_PORT` | ✅ | ❌ | SFTP port (usually 21) |
| `HOSTINGER_REMOTE_PATH` | ✅ | ❌ | Remote directory path |
| `NEXT_PUBLIC_SITE_URL` | ✅ | ✅ | Public site URL |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | ❌ | ✅ | Google Analytics ID |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | ❌ | ✅ | Google Maps API key |
| `HOSTINGER_CONTACT_EMAIL` | ❌ | ❌ | Contact form email |
| `HOSTINGER_API_TOKEN` | ❌ | ❌ | Hostinger API token |

---

For more information, see:
- [SETUP.md](./SETUP.md) - Setup guide
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide

