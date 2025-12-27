'use client';

import { useState, useEffect } from 'react';

type ConsentStatus = 'pending' | 'accepted' | 'rejected';

const CONSENT_STORAGE_KEY = 'urbanprojet77_cookie_consent';

/**
 * Hook to manage GDPR cookie consent
 */
export function useConsent() {
  const [consent, setConsent] = useState<ConsentStatus>('pending');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load consent from localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (stored === 'accepted' || stored === 'rejected') {
        setConsent(stored);
      }
      setIsLoading(false);
    }
  }, []);

  const acceptConsent = () => {
    setConsent('accepted');
    if (typeof window !== 'undefined') {
      localStorage.setItem(CONSENT_STORAGE_KEY, 'accepted');
      // Dispatch event for GA4 to initialize
      window.dispatchEvent(new CustomEvent('consent-accepted'));
    }
  };

  const rejectConsent = () => {
    setConsent('rejected');
    if (typeof window !== 'undefined') {
      localStorage.setItem(CONSENT_STORAGE_KEY, 'rejected');
      // Dispatch event for GA4 to not initialize
      window.dispatchEvent(new CustomEvent('consent-rejected'));
    }
  };

  const hasConsented = consent === 'accepted';
  const needsConsent = consent === 'pending';

  return {
    consent,
    hasConsented,
    needsConsent,
    isLoading,
    acceptConsent,
    rejectConsent,
  };
}

