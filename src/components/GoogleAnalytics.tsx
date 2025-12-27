'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useConsent } from '@/hooks/useConsent';
import { initGA4, trackPageView } from '@/lib/analytics';

export function GoogleAnalytics() {
  const pathname = usePathname();
  const { hasConsented } = useConsent();

  useEffect(() => {
    // Only initialize GA4 if user has consented
    if (hasConsented) {
      initGA4();
    }
  }, [hasConsented]);

  useEffect(() => {
    // Track page view on route change (only if consented)
    if (pathname && hasConsented) {
      trackPageView(pathname);
    }
  }, [pathname, hasConsented]);

  // Listen for consent changes
  useEffect(() => {
    const handleConsentAccepted = () => {
      initGA4();
    };

    window.addEventListener('consent-accepted', handleConsentAccepted);
    return () => {
      window.removeEventListener('consent-accepted', handleConsentAccepted);
    };
  }, []);

  return null;
}

export default GoogleAnalytics;

