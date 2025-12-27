/**
 * SEO Utilities and Metadata Helpers
 */

import { BUSINESS, SEO_DEFAULTS } from './constants';

export interface PageMetadata {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string[];
  ogImage?: string;
}

/**
 * Generate page metadata
 */
export function generateMetadata(metadata: PageMetadata) {
  const title = metadata.title.includes(BUSINESS.name)
    ? metadata.title
    : `${metadata.title} | ${BUSINESS.name}`;

  const canonicalUrl = metadata.canonical || `${BUSINESS.website}/`;

  return {
    title,
    description: metadata.description,
    keywords: metadata.keywords || [],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description: metadata.description,
      url: canonicalUrl,
      siteName: SEO_DEFAULTS.siteName,
      locale: SEO_DEFAULTS.locale,
      type: 'website',
      images: metadata.ogImage ? [{ url: metadata.ogImage }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: metadata.description,
    },
  };
}

/**
 * Generate LocalBusiness JSON-LD schema with enhanced local SEO
 */
export function generateLocalBusinessSchema() {
  const schema: any = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS.name,
    image: `${BUSINESS.website}/images/logo.png`,
    '@id': BUSINESS.website,
    url: BUSINESS.website,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      postalCode: BUSINESS.address.postalCode,
      addressRegion: BUSINESS.address.department,
      addressCountry: 'FR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      // Coordinates can be added if available
    },
    areaServed: {
      '@type': 'State',
      name: BUSINESS.address.department,
    },
    priceRange: '$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '12:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '13:00',
        closes: '17:00',
      },
    ],
  };

  // Add aggregateRating if available (to be populated from Google Business Profile)
  // Example:
  // schema.aggregateRating = {
  //   '@type': 'AggregateRating',
  //   ratingValue: '4.8',
  //   reviewCount: '25',
  // };

  return schema;
}

/**
 * Generate Service schema for VRD services
 */
export function generateServiceSchema(serviceName: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: serviceName,
    provider: {
      '@type': 'LocalBusiness',
      name: BUSINESS.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS.address.street,
        addressLocality: BUSINESS.address.city,
        postalCode: BUSINESS.address.postalCode,
        addressRegion: BUSINESS.address.department,
        addressCountry: 'FR',
      },
    },
    areaServed: {
      '@type': 'State',
      name: BUSINESS.address.department,
    },
    description,
  };
}

/**
 * Generate BreadcrumbList schema
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate VideoObject JSON-LD schema for video content
 * Required for Google Video Search optimization
 */
export function generateVideoSchema({
  name,
  description,
  thumbnailUrl,
  videoUrl,
  embedUrl,
  uploadDate,
  duration,
  contentUrl,
}: {
  name: string;
  description: string;
  thumbnailUrl: string;
  videoUrl?: string;
  embedUrl?: string;
  uploadDate: string; // ISO 8601 format
  duration?: string; // ISO 8601 duration (e.g., "PT1M30S")
  contentUrl?: string;
}) {
  const schema: any = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl,
    uploadDate,
  };

  if (duration) {
    schema.duration = duration;
  }

  if (videoUrl) {
    schema.contentUrl = videoUrl;
  }

  if (embedUrl) {
    schema.embedUrl = embedUrl;
  }

  if (contentUrl) {
    schema.contentUrl = contentUrl;
  }

  // Add publisher (the business)
  schema.publisher = {
    '@type': 'Organization',
    name: BUSINESS.name,
    logo: {
      '@type': 'ImageObject',
      url: `${BUSINESS.website}/images/logo.png`,
    },
  };

  return schema;
}

/**
 * Generate Person schema for architect page
 */
export function generatePersonSchema({
  name,
  jobTitle,
  description,
  image,
  sameAs = [],
}: {
  name: string;
  jobTitle: string;
  description: string;
  image?: string;
  sameAs?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle,
    description,
    image: image || `${BUSINESS.website}/images/architecte.jpg`,
    worksFor: {
      '@type': 'Organization',
      name: BUSINESS.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS.address.street,
        addressLocality: BUSINESS.address.city,
        postalCode: BUSINESS.address.postalCode,
        addressRegion: BUSINESS.address.department,
        addressCountry: 'FR',
      },
    },
    sameAs,
  };
}

