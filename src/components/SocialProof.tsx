'use client';

import Image from 'next/image';
import socialProofData from '../../content/social-proof.json';

interface SocialProofProps {
  showLogos?: boolean;
  showReviews?: boolean;
  showSuccessStories?: boolean;
}

export function SocialProof({
  showLogos = true,
  showReviews = true,
  showSuccessStories = true,
}: SocialProofProps) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Client Logos */}
        {showLogos && socialProofData.clientLogos && socialProofData.clientLogos.length > 0 && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">
              Ils nous font confiance
            </h3>
            <div className="grid grid-cols-3 md:flex md:flex-wrap justify-center items-center gap-6 md:gap-12 opacity-60 hover:opacity-100 transition-opacity">
              {socialProofData.clientLogos.map((logo: { name: string; image: string }, index: number) => (
                <div
                  key={index}
                  className="h-16 md:h-20 w-auto grayscale hover:grayscale-0 transition-all flex items-center justify-center"
                >
                  <Image
                    src={logo.image}
                    alt={logo.name}
                    width={120}
                    height={80}
                    sizes="120px"
                    className="h-full w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Section */}
        {showReviews && socialProofData.reviews && socialProofData.reviews.length > 0 && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">
              Avis clients
            </h3>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {socialProofData.reviews.slice(0, 3).map((review: any, index: number) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-md border border-gray-200"
                >
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < (review.rating || 5) ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">&quot;{review.text}&quot;</p>
                  <p className="text-sm font-semibold text-gray-900">{review.author}</p>
                  {review.source && (
                    <p className="text-xs text-gray-500">{review.source}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Success Stories */}
        {showSuccessStories && socialProofData.successStories && socialProofData.successStories.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">
              Projets réussis
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {socialProofData.successStories.map((story: any, index: number) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200"
                >
                  {story.image && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={story.image}
                        alt={story.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{story.title}</h4>
                    <p className="text-gray-600 text-sm mb-3">{story.location}</p>
                    <p className="text-gray-700 text-sm">{story.description}</p>
                    {story.metrics && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Durée:</span>
                          <span className="font-semibold">{story.metrics.duration}</span>
                        </div>
                        {story.metrics.budget && (
                          <div className="flex justify-between text-sm mt-2">
                            <span className="text-gray-600">Budget:</span>
                            <span className="font-semibold">{story.metrics.budget}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default SocialProof;

