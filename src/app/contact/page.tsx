import { Metadata } from 'next';
import { generateMetadata as genMeta } from '@/lib/seo';
import { ContactForm } from '@/components/ContactForm';
import { GoogleBusinessProfile } from '@/components/GoogleBusinessProfile';
import { BUSINESS } from '@/lib/constants';
import Image from 'next/image';

export const metadata: Metadata = genMeta({
  title: 'Contact - URBAN PROJET 77',
  description:
    'Contactez URBAN PROJET 77 pour vos projets d\'aménagement paysager, VRD ou conception de maisons individuelles en Seine-et-Marne. Devis gratuit.',
  canonical: 'https://urbanprojet77.com/contact',
  keywords: [
    'contact bureau d\'étude VRD 77',
    'devis aménagement paysager Seine-et-Marne',
    'contact paysagiste Chamigny',
    'devis conception maison 77',
    'bureau d\'étude Meaux',
    'URBAN PROJET 77 contact',
  ],
});

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-blue py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Contactez-nous</h1>
          <p className="text-xl text-gray-700 max-w-3xl">
            Travaillons ensemble ! Notre équipe met son savoir-faire au service de vos projets
            d&apos;aménagement, de conception et de construction.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Nos coordonnées</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Adresse</h3>
                  <p className="text-gray-700">
                    {BUSINESS.address.street}
                    <br />
                    {BUSINESS.address.postalCode} {BUSINESS.address.city}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2">Horaires</h3>
                  <p className="text-gray-700">
                    Du lundi au vendredi
                    <br />
                    9h00 - 12h00 puis 13h00 - 17h00
                  </p>
                </div>

                {BUSINESS.email && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Email</h3>
                    <p className="text-gray-700">
                      <a href={`mailto:${BUSINESS.email}`} className="hover:text-blue-600 transition">
                        {BUSINESS.email}
                      </a>
                    </p>
                  </div>
                )}

                {BUSINESS.phone && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Téléphone</h3>
                    <p className="text-gray-700">
                      <a href={`tel:${BUSINESS.phone}`} className="hover:text-blue-600 transition text-xl font-semibold">
                        {BUSINESS.phone}
                      </a>
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-8 text-gray-600 italic">
                Avec URBAN PROJET 77, la précision devient le socle de vos réussites en urbanisme et
                aménagement du territoire.
              </p>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Google Business Profile Section */}
      <GoogleBusinessProfile showMap={true} showReviews={true} showHours={true} showDirections={true} />

      {/* Teamwork Image */}
      <section className="relative h-64 md:h-80">
        <Image
          src="/images/hero-landscape.jpg"
          alt="Travail d'équipe"
          fill
          className="object-cover"
        />
      </section>
    </div>
  );
}
