# Components Documentation

Complete documentation for all React components in the URBAN PROJET 77 website.

## Table of Contents

- [Layout Components](#layout-components)
- [Conversion Components](#conversion-components)
- [Content Components](#content-components)
- [Analytics Components](#analytics-components)
- [Utility Components](#utility-components)

---

## Layout Components

### Header

**File:** `src/components/Header.tsx`

Navigation header with mobile-responsive menu.

**Features:**
- Sticky header (stays visible on scroll)
- Mobile accordion menu
- Dropdown menus for services
- Touch-optimized buttons (44px minimum)

**Props:** None

**Usage:**
```tsx
import { Header } from '@/components/Header';

<Header />
```

**Mobile Menu:**
- Accordion-style submenus
- Smooth animations
- ARIA labels for accessibility

---

### Footer

**File:** `src/components/Footer.tsx`

Site footer with business information and links.

**Features:**
- Business contact information (NAP)
- Navigation links
- Legal links
- Cookie management button
- LocalBusiness schema markup

**Props:** None

**Usage:**
```tsx
import { Footer } from '@/components/Footer';

<Footer />
```

**Sections:**
- Company info (address, phone, email, SIRET)
- Navigation links
- Legal pages (mentions légales, politique de confidentialité)
- Cookie management

---

## Conversion Components

### MobileStickyCTA

**File:** `src/components/MobileStickyCTA.tsx`

Mobile-only sticky CTA bar at bottom of screen.

**Features:**
- Fixed bottom bar (mobile only)
- Phone button with click-to-call
- WhatsApp button (conditional - only if mobile number configured)
- Contact form link
- Floating Action Button (FAB) alternative
- Analytics tracking

**Props:** None

**Usage:**
```tsx
import { MobileStickyCTA } from '@/components/MobileStickyCTA';

<MobileStickyCTA />
```

**Behavior:**
- Only visible on mobile devices (`md:hidden`)
- Sticky positioning (fixed bottom)
- WhatsApp button hidden if no `whatsappPhone` in constants
- All clicks tracked via analytics

**Dependencies:**
- `BUSINESS` constants from `@/lib/constants`
- Analytics functions from `@/lib/analytics`

---

### CTAGrid

**File:** `src/components/CTAGrid.tsx`

Grid of CTA buttons for multiple conversion paths.

**Features:**
- Responsive grid (1-4 columns)
- Multiple CTA options (form, phone, WhatsApp, email)
- Conditional WhatsApp rendering
- Analytics tracking
- Customizable variants

**Props:**
```typescript
interface CTAGridProps {
  variant?: 'primary' | 'secondary';  // Button style variant
  showWhatsApp?: boolean;             // Show WhatsApp button
  showEmail?: boolean;                // Show email button
}
```

**Usage:**
```tsx
import { CTAGrid } from '@/components/CTAGrid';

<CTAGrid variant="primary" showWhatsApp={true} showEmail={true} />
```

**CTAs Included:**
1. **Devis gratuit** - Links to `/contact`
2. **Appeler** - Click-to-call phone link
3. **WhatsApp** - WhatsApp link (conditional)
4. **Email** - Mailto link

---

### ContactForm

**File:** `src/components/ContactForm.tsx`

Contact form with validation and submission handling.

**Features:**
- Form validation
- Success/error states
- Analytics tracking on submit
- PHP backend integration
- Accessible form fields

**Props:** None

**Usage:**
```tsx
import { ContactForm } from '@/components/ContactForm';

<ContactForm />
```

**Form Fields:**
- Name (required)
- Email (required, validated)
- Message (required)

**Submission:**
- Posts to `/api/contact.php`
- Shows success message on completion
- Tracks conversion in GA4
- Resets form after success

---

## Content Components

### TrustSignals

**File:** `src/components/TrustSignals.tsx`

Displays trust signals: stats, certifications, testimonials.

**Features:**
- Animated statistics counters
- Certifications display
- Rotating testimonials carousel
- Auto-rotation (5 seconds)
- Manual navigation dots

**Props:**
```typescript
interface TrustSignalsProps {
  showTestimonials?: boolean;      // Show testimonials section
  showStats?: boolean;             // Show statistics
  showCertifications?: boolean;    // Show certifications
}
```

**Usage:**
```tsx
import { TrustSignals } from '@/components/TrustSignals';

<TrustSignals 
  showTestimonials={true} 
  showStats={true} 
  showCertifications={true} 
/>
```

**Data Source:**
- `content/testimonials.json`

**Statistics Displayed:**
- Years of experience
- Projects completed
- Satisfied clients
- Coverage area (department)

---

### SocialProof

**File:** `src/components/SocialProof.tsx`

Displays social proof: client logos, reviews, success stories.

**Features:**
- Client logos carousel
- Review cards with ratings
- Success stories grid
- Responsive layout

**Props:**
```typescript
interface SocialProofProps {
  showLogos?: boolean;           // Show client logos
  showReviews?: boolean;         // Show reviews
  showSuccessStories?: boolean;  // Show success stories
}
```

**Usage:**
```tsx
import { SocialProof } from '@/components/SocialProof';

<SocialProof 
  showLogos={false} 
  showReviews={true} 
  showSuccessStories={true} 
/>
```

**Data Source:**
- `content/social-proof.json`

---

### MarkdownRenderer

**File:** `src/components/MarkdownRenderer.tsx`

Renders markdown content with custom styling.

**Features:**
- Custom component mapping
- Internal link handling (Next.js Link)
- External link handling (target="_blank")
- Styled headings, lists, blockquotes
- Code block styling

**Props:**
```typescript
interface MarkdownRendererProps {
  content: string;      // Markdown content
  className?: string;  // Additional CSS classes
}
```

**Usage:**
```tsx
import { MarkdownRenderer } from '@/components/MarkdownRenderer';

<MarkdownRenderer content={markdownContent} />
```

**Styling:**
- Headings: Bold, responsive sizes
- Links: Blue color, hover states
- Lists: Proper spacing and indentation
- Blockquotes: Blue left border
- Code: Gray background, monospace font

---

### GoogleBusinessProfile

**File:** `src/components/GoogleBusinessProfile.tsx`

Displays Google Business Profile information and map.

**Features:**
- Google Maps embed (no API key required)
- Business address display
- Business hours
- Directions button
- Reviews link

**Props:**
```typescript
interface GoogleBusinessProfileProps {
  showMap?: boolean;        // Show Google Maps embed
  showReviews?: boolean;    // Show reviews section
  showHours?: boolean;      // Show business hours
  showDirections?: boolean; // Show directions button
}
```

**Usage:**
```tsx
import { GoogleBusinessProfile } from '@/components/GoogleBusinessProfile';

<GoogleBusinessProfile 
  showMap={true} 
  showReviews={true} 
  showHours={true} 
  showDirections={true} 
/>
```

**Map Embed:**
- Uses standard Google Maps embed (no API key)
- Fallback URL format: `https://www.google.com/maps?q={address}&output=embed`
- Responsive iframe

---

## Analytics Components

### GoogleAnalytics

**File:** `src/components/GoogleAnalytics.tsx`

Google Analytics 4 integration with consent management.

**Features:**
- Consent-aware initialization
- Page view tracking
- Route change tracking
- Consent event listeners

**Props:** None

**Usage:**
```tsx
import { GoogleAnalytics } from '@/components/GoogleAnalytics';

<GoogleAnalytics />
```

**Behavior:**
- Only initializes if user consented
- Tracks page views on route changes
- Listens for consent changes
- Requires `NEXT_PUBLIC_GA4_MEASUREMENT_ID` env variable

---

### ConsentBanner

**File:** `src/components/ConsentBanner.tsx`

GDPR-compliant cookie consent banner.

**Features:**
- French language
- Accept/Reject buttons
- localStorage persistence
- Privacy policy link
- Cookie management link

**Props:** None

**Usage:**
```tsx
import { ConsentBanner } from '@/components/ConsentBanner';

<ConsentBanner />
```

**Behavior:**
- Shows on first visit (if no consent stored)
- Stores consent in localStorage
- Dispatches events for GA4 initialization
- Links to privacy policy page

**Storage Key:**
- `urbanprojet77_cookie_consent`
- Values: `'accepted'` | `'rejected'` | `'pending'`

---

## Utility Components

### VideoEmbed

**File:** `src/components/VideoEmbed.tsx`

Embeds videos with responsive iframe.

**Features:**
- Responsive video container
- Aspect ratio preservation
- Lazy loading support

**Props:**
```typescript
interface VideoEmbedProps {
  src: string;        // Video URL
  title?: string;     // Video title (accessibility)
  className?: string; // Additional CSS classes
}
```

**Usage:**
```tsx
import { VideoEmbed } from '@/components/VideoEmbed';

<VideoEmbed 
  src="https://www.youtube.com/embed/VIDEO_ID" 
  title="Project Video" 
/>
```

---

## Component Patterns

### Conditional Rendering

Many components use conditional rendering based on:
- Environment variables
- Business constants (e.g., WhatsApp phone)
- User consent status
- Data availability

**Example:**
```tsx
{hasWhatsApp && (
  <WhatsAppButton />
)}
```

### Analytics Integration

Components that trigger user actions include analytics tracking:

```tsx
onClick={() => trackPhoneClick()}
onClick={() => trackCTAClick('Devis gratuit', 'cta_grid')}
```

### Accessibility

All interactive components include:
- ARIA labels
- Keyboard navigation support
- Focus states
- Semantic HTML

---

## Adding New Components

### Component Template

```tsx
'use client'; // If using hooks or client-side features

import { BUSINESS } from '@/lib/constants';

interface MyComponentProps {
  // Define props here
  title: string;
  optional?: boolean;
}

export function MyComponent({ title, optional = false }: MyComponentProps) {
  return (
    <div className="container mx-auto px-4">
      <h2>{title}</h2>
      {optional && <p>Optional content</p>}
    </div>
  );
}

export default MyComponent;
```

### Best Practices

1. **TypeScript**: Always use TypeScript interfaces for props
2. **Client Components**: Use `'use client'` only when needed
3. **Styling**: Use Tailwind CSS classes
4. **Accessibility**: Include ARIA labels and semantic HTML
5. **Analytics**: Track user interactions where appropriate
6. **Responsive**: Design mobile-first
7. **Performance**: Use Next.js Image component for images

---

## Component Dependencies

### Constants
- `@/lib/constants` - Business information (BUSINESS, NAP, SEO_DEFAULTS)

### Analytics
- `@/lib/analytics` - Tracking functions (trackPhoneClick, trackCTAClick, etc.)

### Hooks
- `@/hooks/useConsent` - Consent management hook

### Next.js
- `next/link` - Client-side navigation
- `next/image` - Optimized images
- `next/navigation` - Navigation hooks (usePathname)

---

For more details, see individual component files in `src/components/`.

