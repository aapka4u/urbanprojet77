/**
 * Google Analytics 4 Integration
 * Tracks page views, conversions, and user interactions
 */

declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string,
      config?: Record<string, any>
    ) => void;
    dataLayer?: any[];
  }
}

// GA4 Measurement ID (to be set in environment variables)
const GA4_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || '';

/**
 * Initialize Google Analytics
 */
export function initGA4() {
  if (typeof window === 'undefined' || !GA4_MEASUREMENT_ID) {
    return;
  }

  // Only initialize if user has consented
  if (!hasConsent()) {
    return;
  }

  // Check if already initialized
  if (window.gtag) {
    return;
  }

  // Load GA4 script
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(script1);

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  const dataLayer = window.dataLayer;
  function gtag(command: string, targetId: string | Date, config?: Record<string, any>) {
    dataLayer.push(arguments);
  }
  (window as any).gtag = gtag;

  gtag('js', new Date());
  gtag('config', GA4_MEASUREMENT_ID, {
    page_path: window.location.pathname,
  });
}

/**
 * Track page view
 */
export function trackPageView(url: string) {
  if (typeof window === 'undefined' || !window.gtag || !GA4_MEASUREMENT_ID) {
    return;
  }

  // Only track if user has consented
  if (!hasConsent()) {
    return;
  }

  window.gtag('config', GA4_MEASUREMENT_ID, {
    page_path: url,
  });
}

/**
 * Check if user has consented to analytics
 */
function hasConsent(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  return localStorage.getItem('urbanprojet77_cookie_consent') === 'accepted';
}

/**
 * Track conversion event with optional beacon transport
 */
export function trackConversion(
  eventName: string,
  params?: Record<string, any>,
  useBeacon: boolean = false
) {
  if (typeof window === 'undefined' || !GA4_MEASUREMENT_ID) {
    return;
  }

  // Only track if user has consented
  if (!hasConsent()) {
    return;
  }

  // Use beacon for critical events that may navigate away
  if (useBeacon && navigator.sendBeacon) {
    const data = JSON.stringify({
      event: eventName,
      ...params,
      measurement_id: GA4_MEASUREMENT_ID,
    });
    navigator.sendBeacon(
      `https://www.google-analytics.com/g/collect?v=2&tid=${GA4_MEASUREMENT_ID}`,
      data
    );
    return;
  }

  // Fallback to standard gtag if beacon not available or not requested
  if (!window.gtag) {
    return;
  }

  window.gtag('event', eventName, {
    ...params,
    send_to: GA4_MEASUREMENT_ID,
  });
}

/**
 * Track form submission
 */
export function trackFormSubmission(formName: string) {
  trackConversion('form_submission', {
    form_name: formName,
    event_category: 'engagement',
    event_label: 'Contact Form',
  });
}

/**
 * Track phone click (uses beacon to ensure tracking before navigation)
 */
export function trackPhoneClick() {
  trackConversion(
    'phone_click',
    {
      event_category: 'engagement',
      event_label: 'Phone Call',
    },
    true // Use beacon for phone clicks
  );
}

/**
 * Track email click (uses beacon to ensure tracking before navigation)
 */
export function trackEmailClick() {
  trackConversion(
    'email_click',
    {
      event_category: 'engagement',
      event_label: 'Email',
    },
    true // Use beacon for email clicks
  );
}

/**
 * Track WhatsApp click
 */
export function trackWhatsAppClick() {
  trackConversion('whatsapp_click', {
    event_category: 'engagement',
    event_label: 'WhatsApp',
  });
}

/**
 * Track CTA click
 */
export function trackCTAClick(ctaText: string, ctaLocation: string) {
  trackConversion('cta_click', {
    event_category: 'engagement',
    event_label: ctaText,
    cta_location: ctaLocation,
  });
}

/**
 * Track service page view
 */
export function trackServiceView(serviceName: string) {
  trackConversion('service_view', {
    event_category: 'content',
    event_label: serviceName,
  });
}

