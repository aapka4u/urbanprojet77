import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page non trouvée | URBAN PROJET 77',
  description: 'La page que vous recherchez n\'existe pas ou a été déplacée.',
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center px-4 max-w-2xl">
        <h1 className="text-6xl font-bold text-blue-600 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Page non trouvée
        </h2>
        <p className="text-gray-600 mb-8">
          Désolé, la page que vous recherchez n&apos;existe pas ou a été déplacée.
        </p>

        {/* Primary actions */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Link
            href="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/contact"
            className="inline-block bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            Nous contacter
          </Link>
        </div>

        {/* Navigation suggestions */}
        <div className="border-t border-gray-300 pt-8">
          <p className="text-gray-600 mb-4">Explorez nos services :</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/amenagements-paysagers-vrd"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              Aménagements VRD
            </Link>
            <span className="text-gray-400">|</span>
            <Link
              href="/conception-maisons"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              Conception maisons
            </Link>
            <span className="text-gray-400">|</span>
            <Link
              href="/video-3d-maison"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              Vidéo 3D
            </Link>
            <span className="text-gray-400">|</span>
            <Link
              href="/architecte"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              L&apos;architecte
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
