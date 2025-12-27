# API & Utilities Documentation

Documentation for utility functions, hooks, and API endpoints.

## Table of Contents

- [Analytics API](#analytics-api)
- [SEO Utilities](#seo-utilities)
- [Content Utilities](#content-utilities)
- [React Hooks](#react-hooks)
- [Constants](#constants)
- [PHP Endpoints](#php-endpoints)

---

## Analytics API

**File:** `src/lib/analytics.ts`

Google Analytics 4 integration with consent management.

### Functions

#### `initGA4()`

Initializes Google Analytics 4.

**Behavior:**
- Only initializes if user has consented
- Checks for existing initialization
- Loads GA4 script dynamically
- Sets up dataLayer

**Usage:**
```typescript
import { initGA4 } from '@/lib/analytics';

// Called automatically by GoogleAnalytics component
initGA4();
```

---

#### `trackPageView(url: string)`

Tracks a page view.

**Parameters:**
- `url` (string): Page path (e.g., `/contact`)

**Usage:**
```typescript
import { trackPageView } from '@/lib/analytics';

trackPageView('/contact');
```

**Behavior:**
- Only tracks if user consented
- Updates GA4 config with new page path

---

#### `trackConversion(eventName: string, params?: Record<string, any>, useBeacon?: boolean)`

Tracks a conversion event.

**Parameters:**
- `eventName` (string): Event name
- `params` (object, optional): Event parameters
- `useBeacon` (boolean, optional): Use sendBeacon for critical events

**Usage:**
```typescript
import { trackConversion } from '@/lib/analytics';

trackConversion('form_submission', {
  form_name: 'contact',
  event_category: 'engagement',
});
```

**Beacon Transport:**
For events that may navigate away (phone/email clicks):

```typescript
trackConversion('phone_click', {
  event_category: 'engagement',
}, true); // Use beacon
```

---

#### `trackFormSubmission(formName: string)`

Tracks form submission.

**Parameters:**
- `formName` (string): Form identifier

**Usage:**
```typescript
import { trackFormSubmission } from '@/lib/analytics';

trackFormSubmission('contact_form');
```

**Event Details:**
- Event: `form_submission`
- Category: `engagement`
- Label: `Contact Form`

---

#### `trackPhoneClick()`

Tracks phone number click.

**Usage:**
```typescript
import { trackPhoneClick } from '@/lib/analytics';

trackPhoneClick();
```

**Event Details:**
- Event: `phone_click`
- Category: `engagement`
- Label: `Phone Call`
- Uses beacon transport (ensures tracking before navigation)

---

#### `trackEmailClick()`

Tracks email link click.

**Usage:**
```typescript
import { trackEmailClick } from '@/lib/analytics';

trackEmailClick();
```

**Event Details:**
- Event: `email_click`
- Category: `engagement`
- Label: `Email`
- Uses beacon transport

---

#### `trackWhatsAppClick()`

Tracks WhatsApp link click.

**Usage:**
```typescript
import { trackWhatsAppClick } from '@/lib/analytics';

trackWhatsAppClick();
```

**Event Details:**
- Event: `whatsapp_click`
- Category: `engagement`
- Label: `WhatsApp`

---

#### `trackCTAClick(ctaText: string, ctaLocation: string)`

Tracks CTA button click.

**Parameters:**
- `ctaText` (string): CTA button text
- `ctaLocation` (string): Location identifier (e.g., `mobile_sticky_bar`)

**Usage:**
```typescript
import { trackCTAClick } from '@/lib/analytics';

trackCTAClick('Devis gratuit', 'cta_grid');
```

**Event Details:**
- Event: `cta_click`
- Category: `engagement`
- Label: CTA text
- Custom parameter: `cta_location`

---

#### `trackServiceView(serviceName: string)`

Tracks service page view.

**Parameters:**
- `serviceName` (string): Service name

**Usage:**
```typescript
import { trackServiceView } from '@/lib/analytics';

trackServiceView('Aménagements paysagers & VRD');
```

**Event Details:**
- Event: `service_view`
- Category: `content`
- Label: Service name

---

### Consent Management

All tracking functions check consent status:

```typescript
function hasConsent(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  return localStorage.getItem('urbanprojet77_cookie_consent') === 'accepted';
}
```

**Behavior:**
- Returns `false` if no consent
- Returns `false` on server-side
- Checks localStorage for consent status

---

## SEO Utilities

**File:** `src/lib/seo.ts`

SEO metadata and schema generation utilities.

### Functions

#### `generateMetadata(metadata: PageMetadata)`

Generates Next.js metadata object.

**Parameters:**
```typescript
interface PageMetadata {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string[];
  ogImage?: string;
}
```

**Usage:**
```typescript
import { generateMetadata as genMeta } from '@/lib/seo';

export const metadata: Metadata = genMeta({
  title: 'Contact - URBAN PROJET 77',
  description: 'Contactez-nous pour vos projets...',
  canonical: 'https://urbanprojet77.com/contact',
  keywords: ['contact', 'devis', '77'],
});
```

**Returns:**
- Next.js Metadata object with:
  - Title (with site name suffix)
  - Description
  - Keywords
  - Canonical URL
  - Open Graph tags
  - Twitter card tags

---

#### `generateLocalBusinessSchema()`

Generates LocalBusiness JSON-LD schema.

**Usage:**
```typescript
import { generateLocalBusinessSchema } from '@/lib/seo';

const schema = generateLocalBusinessSchema();
```

**Returns:**
- JSON-LD schema object with:
  - Business name
  - Address
  - Phone
  - Email
  - Opening hours
  - Area served

**Usage in layout:**
```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
/>
```

---

#### `generateServiceSchema(serviceName: string, description: string)`

Generates Service JSON-LD schema.

**Parameters:**
- `serviceName` (string): Service name
- `description` (string): Service description

**Usage:**
```typescript
import { generateServiceSchema } from '@/lib/seo';

const schema = generateServiceSchema(
  'Aménagements paysagers & VRD',
  'Expertise en aménagement paysager...'
);
```

**Returns:**
- JSON-LD Service schema with provider information

---

#### `generateBreadcrumbSchema(items: Array<{ name: string; url: string }>)`

Generates BreadcrumbList JSON-LD schema.

**Parameters:**
- `items`: Array of breadcrumb items

**Usage:**
```typescript
import { generateBreadcrumbSchema } from '@/lib/seo';

const schema = generateBreadcrumbSchema([
  { name: 'Accueil', url: 'https://urbanprojet77.com' },
  { name: 'Services', url: 'https://urbanprojet77.com/services' },
  { name: 'VRD', url: 'https://urbanprojet77.com/services/vrd' },
]);
```

**Returns:**
- JSON-LD BreadcrumbList schema

---

## Content Utilities

**File:** `src/lib/content.ts`

Markdown content loading and processing utilities.

### Functions

#### `getContentBySlug(slug: string)`

Loads markdown content by slug.

**Parameters:**
- `slug` (string): Content slug (e.g., `amenagements-paysagers-vrd`)

**Returns:**
```typescript
{
  content: string;        // Markdown content
  meta: {
    title: string;
    description: string;
    keywords: string[];
    heroImage?: string;
    gallery?: string[];
    schema?: string;
  };
}
```

**Usage:**
```typescript
import { getContentBySlug } from '@/lib/content';

const content = getContentBySlug('amenagements-paysagers-vrd');
```

---

#### `getAllSlugs()`

Gets all content slugs.

**Returns:**
- Array of slug strings

**Usage:**
```typescript
import { getAllSlugs } from '@/lib/content';

const slugs = getAllSlugs();
// ['amenagements-paysagers-vrd', 'conception-maisons', ...]
```

---

## React Hooks

### `useConsent`

**File:** `src/hooks/useConsent.ts`

Manages GDPR cookie consent state.

**Returns:**
```typescript
{
  consent: 'pending' | 'accepted' | 'rejected';
  hasConsented: boolean;
  needsConsent: boolean;
  isLoading: boolean;
  acceptConsent: () => void;
  rejectConsent: () => void;
}
```

**Usage:**
```typescript
import { useConsent } from '@/hooks/useConsent';

function MyComponent() {
  const { hasConsented, acceptConsent, rejectConsent } = useConsent();

  if (!hasConsented) {
    return <ConsentBanner />;
  }

  return <AnalyticsComponent />;
}
```

**Methods:**
- `acceptConsent()`: Accepts cookies, stores in localStorage, dispatches event
- `rejectConsent()`: Rejects cookies, stores in localStorage, dispatches event

**Storage:**
- Key: `urbanprojet77_cookie_consent`
- Values: `'accepted'` | `'rejected'` | `'pending'`

---

## Constants

**File:** `src/lib/constants.ts`

Business and SEO constants.

### `BUSINESS`

Business information object:

```typescript
export const BUSINESS = {
  name: 'URBAN PROJET 77',
  legalName: 'URBAN PROJET 77',
  address: {
    street: '122B Rue de Vaux',
    city: 'Chamigny',
    postalCode: '77260',
    department: 'Seine-et-Marne',
    departmentCode: '77',
    country: 'France',
  },
  phone: '09 51 68 80 67',
  whatsappPhone: '', // Optional: mobile number for WhatsApp
  email: 'contact@urbanprojet77.com',
  siret: '',
  website: 'https://urbanprojet77.com',
};
```

### `NAP`

Name, Address, Phone for local SEO:

```typescript
export const NAP = {
  name: 'URBAN PROJET 77',
  address: '122B Rue de Vaux, 77260 Chamigny',
  phone: '09 51 68 80 67',
};
```

### `SEO_DEFAULTS`

Default SEO values:

```typescript
export const SEO_DEFAULTS = {
  siteName: 'URBAN PROJET 77',
  defaultTitle: `Bureau d'étude VRD & Paysagiste 77 | URBAN PROJET 77 Chamigny`,
  defaultDescription: `Expert en aménagement paysager...`,
  locale: 'fr_FR',
  region: 'Seine-et-Marne',
  regionCode: '77',
};
```

---

## PHP Endpoints

### Contact Form Handler

**File:** `public/api/contact.php`

Handles contact form submissions.

**Endpoint:** `POST /api/contact.php`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Message content"
}
```

**Response:**
- `200 OK`: Form submitted successfully
- `400 Bad Request`: Invalid data
- `500 Internal Server Error`: Server error

**Email:**
- Sends email to `HOSTINGER_CONTACT_EMAIL` or default
- Includes form data
- Uses PHP `mail()` function

**Security:**
- Basic validation
- Email format validation
- Sanitizes input

---

## Type Definitions

### PageMetadata

```typescript
interface PageMetadata {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string[];
  ogImage?: string;
}
```

### ConsentStatus

```typescript
type ConsentStatus = 'pending' | 'accepted' | 'rejected';
```

---

## Error Handling

### Analytics Errors

All analytics functions handle errors gracefully:
- Return early if `window` is undefined (SSR)
- Return early if GA4 not initialized
- Return early if no consent
- No errors thrown to console

### Content Errors

Content loading functions:
- Return `null` if content not found
- Handle missing files gracefully
- Log errors for debugging

---

## Best Practices

### Using Analytics

1. **Always check consent** before tracking
2. **Use beacon** for critical events (phone/email)
3. **Include context** in event parameters
4. **Test tracking** in GA4 real-time reports

### Using SEO Utilities

1. **Always include** canonical URL
2. **Use keywords** relevant to page
3. **Keep titles** under 60 characters
4. **Keep descriptions** 140-160 characters

### Using Content Utilities

1. **Handle null** returns (content not found)
2. **Validate slugs** before loading
3. **Cache content** if needed (future optimization)

---

For component-specific APIs, see [COMPONENTS.md](./COMPONENTS.md).

