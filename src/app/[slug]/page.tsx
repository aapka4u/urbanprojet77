import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getContentBySlug, getAllSlugs } from '@/lib/content';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { CTAGrid } from '@/components/CTAGrid';
import { VideoEmbed } from '@/components/VideoEmbed';
import { generateServiceSchema, generateVideoSchema, generatePersonSchema } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate static paths for all content pages
 */
export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

/**
 * Generate metadata for the page
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = getContentBySlug(slug);

  if (!content) {
    return {
      title: 'Page non trouvée | URBAN PROJET 77',
    };
  }

  const canonicalUrl = `https://urbanprojet77.com/${slug}`;

  return {
    title: content.meta.title,
    description: content.meta.description,
    keywords: content.meta.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      url: canonicalUrl,
      siteName: 'URBAN PROJET 77',
      locale: 'fr_FR',
      type: 'website',
      images: [
        {
          url: 'https://urbanprojet77.com/og-image.png',
          width: 1200,
          height: 630,
          alt: content.meta.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.meta.title,
      description: content.meta.description,
      images: ['https://urbanprojet77.com/og-image.png'],
    },
  };
}

/**
 * Dynamic content page
 * Renders markdown content from content/ directory with proper layout
 */
export default async function ContentPage({ params }: PageProps) {
  const { slug } = await params;
  const content = getContentBySlug(slug);

  if (!content) {
    notFound();
  }

  // Generate schema based on content type
  let schema: any = null;
  if (content.meta.schema === 'Service') {
    schema = generateServiceSchema(content.meta.title, content.meta.description);
  } else if (content.meta.schema === 'VideoObject' && content.meta.youtubeId) {
    schema = generateVideoSchema({
      name: content.meta.title,
      description: content.meta.description,
      thumbnailUrl: content.meta.thumbnailUrl || `https://img.youtube.com/vi/${content.meta.youtubeId}/maxresdefault.jpg`,
      embedUrl: `https://www.youtube.com/embed/${content.meta.youtubeId}`,
      uploadDate: content.meta.uploadDate || new Date().toISOString(),
      duration: content.meta.duration,
    });
  } else if (content.meta.schema === 'Person') {
    schema = generatePersonSchema({
      name: 'Architecte URBAN PROJET 77',
      jobTitle: 'Architecte inscrit à l\'Ordre',
      description: content.meta.description,
    });
  }

  // Default hero image if none specified
  const heroImage = content.meta.heroImage || '/images/hero-bg-only.png';

  // Check if this is a realisations/gallery page
  const isGalleryPage = slug.includes('realisations');
  const galleryImages = content.meta.gallery || [];

  // Check if this is a video page
  const isVideoPage = content.meta.schema === 'VideoObject';
  const hasVideo = Boolean(content.meta.youtubeId || content.meta.videoUrl);

  return (
    <div className="min-h-screen">
      {/* Schema.org structured data */}
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}

      {/* Hero Section - Full width with background image */}
      <section className="relative h-[400px] md:h-[500px]">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt={content.meta.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
            quality={85}
          />
          {/* Enhanced gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold max-w-4xl leading-tight drop-shadow-lg">
            {content.meta.title}
          </h1>
          {content.meta.description && (
            <p className="mt-4 text-lg md:text-xl max-w-2xl opacity-90 drop-shadow-md">
              {content.meta.description}
            </p>
          )}
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Video Embed for VideoObject pages */}
          {isVideoPage && hasVideo && (
            <div className="mb-12">
              <VideoEmbed
                youtubeId={content.meta.youtubeId}
                videoUrl={content.meta.videoUrl}
                thumbnailUrl={content.meta.thumbnailUrl}
                title={content.meta.title}
              />
            </div>
          )}
          <MarkdownRenderer content={content.content} />
        </div>
      </section>

      {/* Gallery Section for Realisations pages */}
      {isGalleryPage && galleryImages.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Galerie photos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div key={index} className="relative h-64 rounded-lg overflow-hidden shadow-lg group">
                  <Image
                    src={image}
                    alt={`${content.meta.title} - Photo ${index + 1} - URBAN PROJET 77`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Besoin d&apos;un devis ?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Contactez-nous pour discuter de votre projet. Notre équipe est à votre écoute pour vous accompagner.
          </p>
          <div className="max-w-2xl mx-auto">
            <CTAGrid variant="primary" showWhatsApp={true} showEmail={true} />
          </div>
        </div>
      </section>
    </div>
  );
}
