'use client';

import Link from 'next/link';
import { BUSINESS, NAP } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">{BUSINESS.name}</h3>
            <div className="space-y-2 text-gray-300">
              <p>{NAP.address}</p>
              {BUSINESS.phone && <p>Tél: {BUSINESS.phone}</p>}
              {BUSINESS.email && <p>Email: {BUSINESS.email}</p>}
              {BUSINESS.siret && <p>SIRET: {BUSINESS.siret}</p>}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xl font-bold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-blue-400 transition">
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/amenagements-paysagers-vrd"
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  Aménagements paysagers & VRD
                </Link>
              </li>
              <li>
                <Link
                  href="/conception-maisons"
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  Conception de maisons individuelles
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-blue-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xl font-bold mb-4">Informations légales</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-confidentialite"
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      localStorage.removeItem('urbanprojet77_cookie_consent');
                      window.location.reload();
                    }
                  }}
                  className="text-gray-300 hover:text-blue-400 transition text-left"
                >
                  Gérer les cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* NAP Schema for Local SEO */}
        <div
          itemScope
          itemType="https://schema.org/LocalBusiness"
          className="mt-8 pt-8 border-t border-gray-800"
        >
          <div itemProp="name" className="font-bold">{BUSINESS.name}</div>
          <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
            <span itemProp="streetAddress">{BUSINESS.address.street}</span>,{' '}
            <span itemProp="postalCode">{BUSINESS.address.postalCode}</span>{' '}
            <span itemProp="addressLocality">{BUSINESS.address.city}</span>
          </div>
          {BUSINESS.phone && <div itemProp="telephone">{BUSINESS.phone}</div>}
          {BUSINESS.email && <div itemProp="email">{BUSINESS.email}</div>}
        </div>

        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

