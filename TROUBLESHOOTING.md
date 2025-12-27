# Troubleshooting Guide

Common issues and solutions for URBAN PROJET 77 website.

## Table of Contents

- [Build Issues](#build-issues)
- [Deployment Issues](#deployment-issues)
- [Runtime Issues](#runtime-issues)
- [Performance Issues](#performance-issues)
- [Analytics Issues](#analytics-issues)
- [SEO Issues](#seo-issues)

---

## Build Issues

### Build Fails with Module Not Found

**Error:**
```
Module not found: Can't resolve '@/components/...'
```

**Solution:**
1. Check `tsconfig.json` paths configuration
2. Verify file exists at path
3. Check import path spelling
4. Restart TypeScript server

---

### Build Fails with Type Errors

**Error:**
```
Type error: Property 'xxx' does not exist on type 'yyy'
```

**Solution:**
1. Check TypeScript types
2. Verify interface definitions
3. Add missing type definitions
4. Use type assertions if needed: `(obj as any).property`

---

### Build Output Missing Files

**Error:** `out/` directory missing or incomplete

**Solution:**
1. Check `next.config.js` configuration
2. Verify `output: 'export'` is set
3. Check for build errors in console
4. Clear cache: `rm -rf .next out`
5. Rebuild: `npm run build`

---

### Image Optimization Fails

**Error:** Image optimization script errors

**Solution:**
1. Check image paths in `public/images/`
2. Verify image files exist
3. Check file permissions
4. Run script manually: `node scripts/optimize-images.mjs`
5. Install sharp if needed: `npm install sharp`

---

## Deployment Issues

### SFTP Connection Failed

**Error:**
```
ECONNREFUSED or ETIMEDOUT
```

**Solutions:**
1. **Verify credentials** in `.env.local`
   ```bash
   HOSTINGER_SFTP_HOST=ftp.urbanprojet77.com
   HOSTINGER_SFTP_USER=your-username
   HOSTINGER_SFTP_PASSWORD=your-password
   HOSTINGER_SFTP_PORT=21
   ```

2. **Check Hostinger hPanel** for correct credentials
3. **Try different port** (21, 22, or 990)
4. **Check firewall** allows SFTP connections
5. **Test connection** with SFTP client (FileZilla)

---

### Upload Permission Denied

**Error:**
```
Permission denied or Access denied
```

**Solutions:**
1. Verify SFTP user has write permissions
2. Check `HOSTINGER_REMOTE_PATH` is correct (`/public_html`)
3. Ensure directory exists on server
4. Contact Hostinger support

---

### Site Not Loading After Deploy

**Symptoms:**
- Blank page
- 404 errors
- CSS not loading

**Solutions:**
1. **Check `.htaccess`** exists in `public_html/`
2. **Verify file permissions:**
   - Files: 644
   - Directories: 755
3. **Check PHP version** in Hostinger hPanel (7.4+)
4. **Review error logs** in Hostinger hPanel
5. **Verify `out/` contents** uploaded correctly

---

### Rollback Not Working

**Error:** Rollback script fails

**Solutions:**
1. Check backup directory exists: `backups/`
2. Verify backup contains files
3. Manually restore via Hostinger File Manager
4. Check SFTP permissions for backup directory

---

## Runtime Issues

### Images Not Loading

**Symptoms:**
- Broken image icons
- 404 errors in console

**Solutions:**
1. **Check image paths** in code
2. **Verify images exist** in `public/images/`
3. **Check image URLs** are correct
4. **Verify images uploaded** to server
5. **Check browser console** for 404 errors

**Common Issues:**
- Wrong path: `/images/image.jpg` vs `images/image.jpg`
- Missing file extension
- Case sensitivity (Linux servers)

---

### Contact Form Not Working

**Symptoms:**
- Form submits but no email received
- Form shows error

**Solutions:**
1. **Verify PHP file exists:** `public/api/contact.php`
2. **Check PHP enabled** on Hostinger
3. **Test PHP file directly:** `https://urbanprojet77.com/api/contact.php`
4. **Check email configuration** in PHP file
5. **Verify `HOSTINGER_CONTACT_EMAIL`** in `.env.local`
6. **Check spam folder** for emails

**Debug:**
```php
// Add to contact.php for debugging
error_log('Form submitted: ' . print_r($_POST, true));
```

---

### Mobile Menu Not Working

**Symptoms:**
- Menu doesn't open
- Accordion not expanding

**Solutions:**
1. Check JavaScript console for errors
2. Verify React hooks are working
3. Check component state management
4. Test on different mobile devices
5. Clear browser cache

---

### Sticky CTA Covers Content

**Symptoms:**
- Footer or content hidden behind sticky bar

**Solutions:**
1. Verify padding added to `<main>` element
2. Check padding value: `pb-[calc(6rem+env(safe-area-inset-bottom))]`
3. Test on different screen sizes
4. Adjust padding if needed

---

## Performance Issues

### Slow Page Load

**Symptoms:**
- Long load times
- Poor Lighthouse scores

**Solutions:**
1. **Optimize images:**
   ```bash
   node scripts/optimize-images.mjs
   ```
2. **Check image sizes** (< 200KB for hero, < 100KB for others)
3. **Enable lazy loading** for below-fold images
4. **Minify CSS/JS** (Next.js does this automatically)
5. **Check server response time** in Hostinger

---

### Large Bundle Size

**Symptoms:**
- Slow initial load
- Large JavaScript bundles

**Solutions:**
1. Check bundle analyzer output
2. Remove unused dependencies
3. Use dynamic imports for large components
4. Optimize imports (tree shaking)

---

### Font Loading Issues

**Symptoms:**
- Text flashes or shifts
- Fonts load slowly

**Solutions:**
1. Verify `font-display: swap` in font config
2. Check font preloading (if needed)
3. Use fallback fonts
4. Subset fonts (Latin only)

---

## Analytics Issues

### GA4 Not Tracking

**Symptoms:**
- No data in GA4
- Events not firing

**Solutions:**
1. **Check consent:** User must accept cookies
2. **Verify Measurement ID:** `NEXT_PUBLIC_GA4_MEASUREMENT_ID`
3. **Check GA4 property** is configured correctly
4. **Test in real-time reports** in GA4
5. **Check browser console** for errors
6. **Verify consent banner** appears and works

**Debug:**
```typescript
// Add to component
console.log('GA4 ID:', process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID);
console.log('Consent:', localStorage.getItem('urbanprojet77_cookie_consent'));
```

---

### Events Not Tracking

**Symptoms:**
- Page views track but events don't

**Solutions:**
1. Check event names match GA4 configuration
2. Verify consent status
3. Check event parameters
4. Test in GA4 DebugView
5. Check browser console for errors

---

### Consent Banner Not Appearing

**Symptoms:**
- Banner doesn't show
- Can't accept/reject cookies

**Solutions:**
1. Check `ConsentBanner` component is in layout
2. Verify `useConsent` hook is working
3. Check localStorage access
4. Clear localStorage: `localStorage.clear()`
5. Test in incognito mode

---

## SEO Issues

### Meta Tags Not Showing

**Symptoms:**
- Missing titles/descriptions in search results

**Solutions:**
1. Check `generateMetadata` function usage
2. Verify metadata exported from pages
3. Check canonical URLs
4. Test with SEO tools (Google Search Console)
5. Verify Open Graph tags

---

### Schema Markup Errors

**Symptoms:**
- Schema validation errors in Google Search Console

**Solutions:**
1. Validate schema with Google Rich Results Test
2. Check JSON-LD syntax
3. Verify required fields present
4. Test schema in browser console

---

### Sitemap Not Updating

**Symptoms:**
- Old URLs in sitemap
- Missing pages

**Solutions:**
1. Regenerate sitemap: `npm run sitemap`
2. Check `scripts/generate-sitemap.mjs`
3. Verify all pages included
4. Check sitemap format
5. Submit to Google Search Console

---

## Common Error Messages

### "Cannot find module"

**Solution:**
```bash
rm -rf node_modules .next
npm install
```

---

### "Port 3000 already in use"

**Solution:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

---

### "ENOENT: no such file or directory"

**Solution:**
1. Check file path exists
2. Verify file permissions
3. Check case sensitivity
4. Verify working directory

---

### "TypeError: Cannot read property"

**Solution:**
1. Check object exists before accessing
2. Add null checks
3. Use optional chaining: `obj?.property`
4. Verify data structure

---

## Getting Help

### Debug Steps

1. **Check browser console** for errors
2. **Check server logs** in Hostinger
3. **Test locally** first (`npm run dev`)
4. **Verify environment variables**
5. **Check file permissions**

### Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Hostinger Support](https://www.hostinger.com/support)
- [Google Analytics Help](https://support.google.com/analytics)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Log Files

- Build errors: Check terminal output
- Runtime errors: Browser console
- Server errors: Hostinger error logs
- Analytics: GA4 DebugView

---

## Prevention

### Best Practices

1. **Test locally** before deploying
2. **Run QA checks** (`npm run qa`)
3. **Check console** for errors
4. **Verify environment** variables
5. **Backup before** major changes
6. **Monitor analytics** regularly

### Regular Maintenance

- **Weekly:** Check for errors, review analytics
- **Monthly:** Update dependencies, optimize images
- **Quarterly:** Review SEO performance, update content

---

**Last Updated:** 2025-01-XX

