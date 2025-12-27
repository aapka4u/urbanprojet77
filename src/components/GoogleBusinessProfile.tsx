'use client';

import { BUSINESS } from '@/lib/constants';

interface GoogleBusinessProfileProps {
  showMap?: boolean;
  showReviews?: boolean;
  showHours?: boolean;
  showDirections?: boolean;
}

export function GoogleBusinessProfile({
  showMap = true,
  showReviews = true,
  showHours = true,
  showDirections = true,
}: GoogleBusinessProfileProps) {
  const address = `${BUSINESS.address.street}, ${BUSINESS.address.postalCode} ${BUSINESS.address.city}`;
  // Use standard Google Maps embed (no API key required)
  // For future enhancement with API key, use: `https://www.google.com/maps/embed/v1/place?key=${API_KEY}&q=${encodeURIComponent(address)}`
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  // Business hours (to be updated with actual hours)
  const businessHours = [
    { day: 'Lundi', hours: '9h00 - 12h00 puis 13h00 - 17h00' },
    { day: 'Mardi', hours: '9h00 - 12h00 puis 13h00 - 17h00' },
    { day: 'Mercredi', hours: '9h00 - 12h00 puis 13h00 - 17h00' },
    { day: 'Jeudi', hours: '9h00 - 12h00 puis 13h00 - 17h00' },
    { day: 'Vendredi', hours: '9h00 - 12h00 puis 13h00 - 17h00' },
    { day: 'Samedi', hours: 'Fermé' },
    { day: 'Dimanche', hours: 'Fermé' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Google Maps Embed */}
          {showMap && (
            <div className="rounded-lg overflow-hidden shadow-lg">
              <iframe
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={mapUrl}
                title="Localisation URBAN PROJET 77"
              />
            </div>
          )}

          {/* Business Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Notre localisation
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Adresse:</strong>
              </p>
              <p className="text-gray-700 mb-4">
                {BUSINESS.address.street}
                <br />
                {BUSINESS.address.postalCode} {BUSINESS.address.city}
              </p>

              {showDirections && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition mb-6"
                >
                  Obtenir l&apos;itinéraire
                </a>
              )}
            </div>

            {/* Business Hours */}
            {showHours && (
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">Horaires d&apos;ouverture</h4>
                <div className="space-y-2">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="font-medium text-gray-700">{schedule.day}</span>
                      <span className="text-gray-600">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews Section */}
            {showReviews && (
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">Avis Google</h4>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-gray-700 mb-2">
                    Consultez nos avis clients sur Google Business Profile
                  </p>
                  <a
                    href={`https://www.google.com/maps/place/${encodeURIComponent(address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 underline font-semibold"
                  >
                    Voir les avis →
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GoogleBusinessProfile;

