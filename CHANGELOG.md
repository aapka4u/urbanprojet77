# Changelog

All notable changes to URBAN PROJET 77 website project.

## [Unreleased]

### Added
- Comprehensive documentation (README, COMPONENTS, DEPLOYMENT, ENVIRONMENT, API, TROUBLESHOOTING, CONTRIBUTING)
- GDPR-compliant cookie consent banner
- Google Analytics 4 integration with consent management
- Mobile sticky CTA bar with multiple conversion paths
- Trust signals component (testimonials, stats, certifications)
- Social proof component (reviews, success stories)
- Google Business Profile integration
- Image optimization script
- Pre-deploy QA checks
- SEO crawl and reporting tools

### Fixed
- WhatsApp CTA pointing to landline (now conditional on mobile number)
- Google Maps embed broken without API key (uses standard embed)
- Mobile sticky CTA covering content (added padding to main)
- Missing teamwork.jpg image (replaced with existing image)
- Image optimization script ESM imports
- Analytics events lost on mobile (added beacon transport)
- Unnecessary font preconnect links removed

### Changed
- Updated testimonials with disclaimer (examples until real ones added)
- Enhanced LocalBusiness schema with opening hours
- Improved mobile navigation with accordion menus
- Optimized font loading (subsetting, preload, fallbacks)
- Mobile hero optimization (reduced height, responsive images)

### Security
- GDPR compliance with consent banner
- Environment variables for sensitive data
- Secure SFTP deployment

---

## [1.0.0] - 2025-01-XX

### Added
- Initial Next.js project setup
- Static export configuration
- SFTP deployment script
- Contact form with PHP backend
- Local SEO optimization
- Mobile-responsive design
- Basic components (Header, Footer, ContactForm)
- Content management system (Markdown-based)
- SEO utilities (metadata, schema generation)
- Sitemap generation
- Robots.txt

---

## Format

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

### Types of Changes

- **Added** - New features
- **Changed** - Changes in existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security fixes

