'use client';

import { useState, useEffect } from 'react';
import testimonialsData from '../../content/testimonials.json';

interface Testimonial {
  name: string;
  role: string;
  company?: string;
  quote: string;
  rating?: number;
}

interface TrustSignalsProps {
  showTestimonials?: boolean;
  showStats?: boolean;
  showCertifications?: boolean;
}

export function TrustSignals({
  showTestimonials = true,
  showStats = true,
  showCertifications = true,
}: TrustSignalsProps) {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonials: Testimonial[] = testimonialsData.testimonials || [];

  // Auto-rotate testimonials
  useEffect(() => {
    if (testimonials.length > 1) {
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [testimonials.length]);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Stats Section */}
        {showStats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                {testimonialsData.stats?.yearsExperience || '10+'}
              </div>
              <p className="text-gray-600 font-medium">Années d&apos;expérience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                {testimonialsData.stats?.projectsCompleted || '200+'}
              </div>
              <p className="text-gray-600 font-medium">Projets réalisés</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                {testimonialsData.stats?.satisfiedClients || '150+'}
              </div>
              <p className="text-gray-600 font-medium">Clients satisfaits</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                {testimonialsData.stats?.coverageArea || '77'}
              </div>
              <p className="text-gray-600 font-medium">Département couvert</p>
            </div>
          </div>
        )}

        {/* Certifications Section */}
        {showCertifications && testimonialsData.certifications && testimonialsData.certifications.length > 0 && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">
              Certifications & Qualifications
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              {testimonialsData.certifications.map((cert: string, index: number) => (
                <div
                  key={index}
                  className="bg-blue-50 border border-blue-200 rounded-lg px-6 py-3 text-blue-700 font-semibold"
                >
                  {cert}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Testimonials Section - Only shown when real testimonials are available */}
        {showTestimonials && testimonials.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">
              Ce que disent nos clients
            </h3>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8 md:p-12 relative">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`transition-opacity duration-500 ${
                    index === currentTestimonial ? 'opacity-100' : 'opacity-0 absolute inset-0'
                  }`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    {testimonial.rating && (
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-5 h-5 ${
                              i < testimonial.rating! ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    )}
                  </div>
                  <blockquote className="text-lg md:text-xl text-gray-800 italic mb-6">
                    &quot;{testimonial.quote}&quot;
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-gray-600 text-sm">
                        {testimonial.role}
                        {testimonial.company && ` • ${testimonial.company}`}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Testimonial Navigation Dots */}
              {testimonials.length > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentTestimonial ? 'bg-blue-600 w-8' : 'bg-gray-300'
                      }`}
                      aria-label={`Voir témoignage ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default TrustSignals;

