import { Metadata } from 'next';
import { generateMetadata as genMeta } from '@/lib/seo';
import { BUSINESS } from '@/lib/constants';

export const metadata: Metadata = genMeta({
  title: 'Mentions légales - URBAN PROJET 77',
  description: 'Mentions légales du site URBAN PROJET 77',
  canonical: 'https://urbanprojet77.com/mentions-legales',
});

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Mentions légales</h1>

        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Éditeur du site</h2>
            <p>
              <strong>{BUSINESS.name}</strong>
              <br />
              {BUSINESS.address.street}
              <br />
              {BUSINESS.address.postalCode} {BUSINESS.address.city}
              <br />
              {BUSINESS.address.department} ({BUSINESS.address.departmentCode})
            </p>
            {BUSINESS.siret && (
              <p className="mt-2">
                <strong>SIRET:</strong> {BUSINESS.siret}
              </p>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Hébergement</h2>
            <p>
              Le site est hébergé par Hostinger.
              <br />
              Hostinger International Ltd.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Propriété intellectuelle</h2>
            <p>
              L'ensemble du contenu de ce site (textes, images, logos, etc.) est la propriété de{' '}
              {BUSINESS.name} et est protégé par les lois françaises et internationales relatives
              à la propriété intellectuelle.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Protection des données</h2>
            <p>
              Les données personnelles collectées sur ce site sont traitées conformément à la
              réglementation en vigueur (RGPD). Pour plus d'informations, consultez notre{' '}
              <a href="/politique-confidentialite" className="text-gray-700 hover:text-gray-900 underline">
                politique de confidentialité
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Contact</h2>
            <p>
              Pour toute question concernant ce site, vous pouvez nous contacter à l'adresse:{' '}
              {BUSINESS.email}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

