import { Metadata } from 'next';
import { generateMetadata as genMeta } from '@/lib/seo';
import { BUSINESS } from '@/lib/constants';

export const metadata: Metadata = genMeta({
  title: 'Politique de confidentialité - URBAN PROJET 77',
  description: 'Politique de confidentialité et protection des données personnelles',
  canonical: 'https://urbanprojet77.com/politique-confidentialite',
});

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Politique de confidentialité</h1>

        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Collecte des données</h2>
            <p>
              {BUSINESS.name} collecte les données personnelles suivantes via le formulaire de
              contact :
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Nom et prénom</li>
              <li>Adresse email</li>
              <li>Numéro de téléphone (optionnel)</li>
              <li>Message</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Utilisation des données</h2>
            <p>
              Les données collectées sont utilisées uniquement pour répondre à vos demandes de
              contact et vous fournir les informations demandées concernant nos services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Conservation des données</h2>
            <p>
              Les données personnelles sont conservées pendant la durée nécessaire aux finalités
              pour lesquelles elles ont été collectées, conformément à la réglementation en
              vigueur.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Vos droits</h2>
            <p>
              Conformément au RGPD, vous disposez des droits suivants concernant vos données
              personnelles :
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Droit d'accès</li>
              <li>Droit de rectification</li>
              <li>Droit à l'effacement</li>
              <li>Droit à la limitation du traitement</li>
              <li>Droit à la portabilité</li>
              <li>Droit d'opposition</li>
            </ul>
            <p className="mt-4">
              Pour exercer ces droits, contactez-nous à l'adresse : {BUSINESS.email}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Cookies</h2>
            <p>
              Ce site n'utilise pas de cookies de tracking. Seuls les cookies techniques
              nécessaires au fonctionnement du site peuvent être utilisés.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Contact</h2>
            <p>
              Pour toute question concernant cette politique de confidentialité, vous pouvez nous
              contacter à l'adresse : {BUSINESS.email}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

