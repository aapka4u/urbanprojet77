import { Metadata } from 'next';
import { generateMetadata as genMeta } from '@/lib/seo';
import homeContent from '../../content/home.json';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = genMeta({
  title: homeContent.metaTitle,
  description: homeContent.metaDescription,
  canonical: 'https://urbanprojet77.com',
  keywords: [
    'bureau d\'étude VRD 77',
    'bureau d\'étude VRD Seine-et-Marne',
    'aménagement paysager 77',
    'maître d\'œuvre VRD Seine-et-Marne',
    'conception maison individuelle 77',
    'Chamigny',
    'Meaux',
    'Coulommiers',
  ],
});

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Optimized for mobile */}
      <section className="relative h-[400px] md:h-screen md:min-h-[600px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-bg-only.png"
            alt="Vue aérienne"
            fill
            className="object-cover"
            priority
            sizes="100vw"
            quality={85}
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Centered Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 max-w-4xl">
            Bureau d&apos;étude VRD et aménagements paysagers en Seine-et-Marne (77)
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-light mb-2">
            <span className="font-bold">URBAN PROJET 77</span>
          </p>
          <p className="text-base md:text-xl lg:text-2xl italic font-light max-w-2xl mb-4">
            {homeContent.hero.subtitle}
          </p>
          <p className="text-sm md:text-lg font-medium max-w-3xl mb-6 opacity-90">
            Bureau d&apos;étude spécialisé en aménagements paysagers, VRD et conception de maisons individuelles en Seine-et-Marne (77)
          </p>
          <p className="text-sm md:text-base mb-8 opacity-80">
            Basé à Chamigny, nous intervenons dans tout le département 77
          </p>
          <Link
            href="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg text-lg"
          >
            Demander un devis gratuit
          </Link>
        </div>
      </section>

      {/* Services Section - Two cards with blue gradient backgrounds */}
      <section className="py-16 bg-gradient-blue">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-700 mb-8 text-lg font-medium">
            Découvrez nos deux domaines d&apos;expertise :
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* VRD Services Card */}
            <Link href="/amenagements-paysagers-vrd" className="bg-gradient-to-br from-blue-100 to-blue-200 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Aménagements paysagers<br />et VRD
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                (Voiries et Réseaux Divers)
              </p>
              <span className="text-blue-600 hover:text-blue-700 underline font-semibold">
                En savoir plus →
              </span>
            </Link>

            {/* Maisons Services Card */}
            <Link href="/conception-maisons" className="bg-gradient-to-br from-blue-100 to-blue-200 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Conception de maisons<br />individuelles & aménagements
              </h2>
              <span className="text-blue-600 hover:text-blue-700 underline font-semibold">
                En savoir plus →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Details Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
            Nos prestations
          </h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* VRD Details */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm">1</span>
                Aménagements paysagers & VRD
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  Conception de réseaux (eaux usées, pluviales, AEP, électricité)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  Études de voirie et dimensionnement hydraulique
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  Gestion des eaux pluviales à la source
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  Levés topographiques et implantations
                </li>
              </ul>
              <Link href="/amenagements-paysagers-vrd" className="inline-block mt-6 text-blue-600 hover:text-blue-700 font-semibold underline">
                Découvrir ce service →
              </Link>
            </div>

            {/* Maisons Details */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm">2</span>
                Conception de maisons individuelles
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  Étude de faisabilité et plans détaillés
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  Accompagnement du permis de construire
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  Coordination entre architectes et entreprises
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  Suivi de chantier jusqu&apos;à réception
                </li>
              </ul>
              <Link href="/conception-maisons" className="inline-block mt-6 text-blue-600 hover:text-blue-700 font-semibold underline">
                Découvrir ce service →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client Types Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-4">
            Nous accompagnons
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Particuliers, promoteurs ou collectivités : nous adaptons notre expertise à vos besoins
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Particuliers</h3>
              <p className="text-gray-600">
                Votre projet de maison ou d&apos;aménagement extérieur
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Promoteurs</h3>
              <p className="text-gray-600">
                VRD et viabilisation de lotissements
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Collectivités</h3>
              <p className="text-gray-600">
                Aménagements urbains et espaces publics
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals Section - Real facts only */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
            Pourquoi nous choisir
          </h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-gray-800 font-medium">Accompagnement du permis jusqu&apos;à la réception</p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-gray-800 font-medium">Bureau d&apos;étude basé en Seine-et-Marne (77)</p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-gray-800 font-medium">Devis gratuit sous 48h</p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-gray-800 font-medium">Particuliers, promoteurs, collectivités</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Blue gradient background */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {homeContent.cta.title}
          </h2>
          <p className="text-lg max-w-4xl mx-auto mb-4 leading-relaxed">
            Qu&apos;il s&apos;agisse d&apos;un aménagement paysager, de travaux VRD, d&apos;une construction neuve,
            d&apos;une réhabilitation ou de la conception d&apos;une maison individuelle,{' '}
            <strong>URBAN PROJET 77</strong> met son expertise à votre disposition.
          </p>
          <p className="text-lg max-w-4xl mx-auto mb-8 leading-relaxed">
            Nous vous accompagnons à chaque étape pour concevoir des solutions sur mesure,
            durables et parfaitement adaptées à vos besoins.
          </p>
          <Link
            href={homeContent.cta.buttonLink}
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition shadow-lg"
          >
            {homeContent.cta.buttonText}
          </Link>
        </div>
      </section>

      {/* Tagline Section */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl font-semibold text-gray-800 italic">
            Avec URBAN PROJET 77, la précision devient le socle de vos réussites en urbanisme et aménagement du territoire
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-800 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center text-white mb-12">
            <p className="text-lg uppercase tracking-wider mb-2">NOUS SOMMES</p>
            <p className="text-2xl font-bold">À VOTRE ÉCOUTE</p>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-8 text-center max-w-2xl mx-auto">
            <div className="text-white">
              <p className="text-blue-400 mb-2 font-semibold text-lg">Email</p>
              <a
                href={`mailto:${homeContent.contact.email}`}
                className="text-white hover:text-blue-300 transition"
              >
                {homeContent.contact.email}
              </a>
            </div>
            <div className="text-white">
              <p className="text-blue-400 mb-2 font-semibold text-lg">Téléphone</p>
              <a
                href={`tel:${homeContent.contact.phone.replace(/\s/g, '')}`}
                className="text-white hover:text-blue-300 transition text-xl font-semibold"
              >
                {homeContent.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
