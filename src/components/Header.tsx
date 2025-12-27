'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [vrdDropdownOpen, setVrdDropdownOpen] = useState(false);
  const [maisonsDropdownOpen, setMaisonsDropdownOpen] = useState(false);
  const [videoDropdownOpen, setVideoDropdownOpen] = useState(false);
  const [mobileVrdOpen, setMobileVrdOpen] = useState(false);
  const [mobileMaisonsOpen, setMobileMaisonsOpen] = useState(false);
  const [mobileVideoOpen, setMobileVideoOpen] = useState(false);

  const isActive = (path: string) => pathname === path;
  const isGroupActive = (path: string) => pathname?.startsWith(path);

  return (
    <header className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50 transition-all">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-tight text-blue-600">
            URBAN PROJET 77
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`transition font-medium ${isActive('/') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Accueil
            </Link>

            {/* VRD Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setVrdDropdownOpen(true)}
              onMouseLeave={() => setVrdDropdownOpen(false)}
            >
              <button className={`flex items-center transition font-medium ${isGroupActive('/amenagements') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}>
                Aménagements paysagers & VRD
                <svg
                  className={`ml-1 w-4 h-4 transition-transform duration-200 ${vrdDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {vrdDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 lg:w-64 max-w-[calc(100vw-2rem)] bg-white shadow-xl rounded-lg py-2 z-50 border border-gray-100">
                  <Link
                    href="/amenagements-paysagers-vrd"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    Nos services VRD
                  </Link>
                  <Link
                    href="/realisations-vrd"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    Nos réalisations VRD
                  </Link>
                </div>
              )}
            </div>

            {/* Maisons Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setMaisonsDropdownOpen(true)}
              onMouseLeave={() => setMaisonsDropdownOpen(false)}
            >
              <button className={`flex items-center transition font-medium ${isGroupActive('/conception-maisons') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}>
                Conception de maisons
                <svg
                  className={`ml-1 w-4 h-4 transition-transform duration-200 ${maisonsDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {maisonsDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 lg:w-64 max-w-[calc(100vw-2rem)] bg-white shadow-xl rounded-lg py-2 z-50 border border-gray-100">
                  <Link
                    href="/conception-maisons"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    Nos services maisons
                  </Link>
                  <Link
                    href="/realisations-maisons"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    Nos réalisations maisons
                  </Link>
                </div>
              )}
            </div>

            {/* Video 3D Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setVideoDropdownOpen(true)}
              onMouseLeave={() => setVideoDropdownOpen(false)}
            >
              <button className={`flex items-center transition font-medium ${isActive('/video-3d-maison') || isActive('/architecte') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}>
                Vidéo 3D Maison
                <svg
                  className={`ml-1 w-4 h-4 transition-transform duration-200 ${videoDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {videoDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 lg:w-64 max-w-[calc(100vw-2rem)] bg-white shadow-xl rounded-lg py-2 z-50 border border-gray-100">
                  <Link
                    href="/video-3d-maison"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    Notre service vidéo 3D
                  </Link>
                  <Link
                    href="/architecte"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    L'architecte
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className={`transition font-medium ${isActive('/contact') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-[80vh] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
          <div className="space-y-1 pb-4">
            <Link
              href="/"
              className={`block py-3 px-2 rounded transition font-medium min-h-[44px] flex items-center ${isActive('/') ? 'text-blue-600 bg-gray-50' : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Accueil
            </Link>

            {/* VRD Mobile Section - Accordion */}
            <div className="py-1">
              <button
                onClick={() => setMobileVrdOpen(!mobileVrdOpen)}
                className="w-full flex items-center justify-between py-3 px-2 text-gray-900 font-medium hover:bg-gray-50 rounded transition"
                aria-expanded={mobileVrdOpen}
                aria-controls="mobile-vrd-menu"
              >
                <span>Aménagements paysagers & VRD</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-200 ${mobileVrdOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                id="mobile-vrd-menu"
                className={`overflow-hidden transition-all duration-300 ${mobileVrdOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="pl-4 border-l-2 border-gray-100 ml-2 space-y-1">
                <Link
                  href="/amenagements-paysagers-vrd"
                    className="block py-2 px-2 text-gray-600 hover:text-blue-600 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Nos services VRD
                </Link>
                <Link
                  href="/realisations-vrd"
                    className="block py-2 px-2 text-gray-600 hover:text-blue-600 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Nos réalisations VRD
                </Link>
                </div>
              </div>
            </div>

            {/* Maisons Mobile Section - Accordion */}
            <div className="py-1">
              <button
                onClick={() => setMobileMaisonsOpen(!mobileMaisonsOpen)}
                className="w-full flex items-center justify-between py-3 px-2 text-gray-900 font-medium hover:bg-gray-50 rounded transition"
                aria-expanded={mobileMaisonsOpen}
                aria-controls="mobile-maisons-menu"
              >
                <span>Conception de maisons</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-200 ${mobileMaisonsOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                id="mobile-maisons-menu"
                className={`overflow-hidden transition-all duration-300 ${mobileMaisonsOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="pl-4 border-l-2 border-gray-100 ml-2 space-y-1">
                <Link
                  href="/conception-maisons"
                    className="block py-2 px-2 text-gray-600 hover:text-blue-600 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Nos services maisons
                </Link>
                <Link
                  href="/realisations-maisons"
                    className="block py-2 px-2 text-gray-600 hover:text-blue-600 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Nos réalisations maisons
                </Link>
                </div>
              </div>
            </div>

            {/* Video 3D Mobile Section - Accordion */}
            <div className="py-1">
              <button
                onClick={() => setMobileVideoOpen(!mobileVideoOpen)}
                className="w-full flex items-center justify-between py-3 px-2 text-gray-900 font-medium hover:bg-gray-50 rounded transition"
                aria-expanded={mobileVideoOpen}
                aria-controls="mobile-video-menu"
              >
                <span>Vidéo 3D Maison</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-200 ${mobileVideoOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                id="mobile-video-menu"
                className={`overflow-hidden transition-all duration-300 ${mobileVideoOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="pl-4 border-l-2 border-gray-100 ml-2 space-y-1">
                  <Link
                    href="/video-3d-maison"
                    className="block py-2 px-2 text-gray-600 hover:text-blue-600 transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Notre service vidéo 3D
                  </Link>
                  <Link
                    href="/architecte"
                    className="block py-2 px-2 text-gray-600 hover:text-blue-600 transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    L'architecte
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className={`block py-3 px-2 rounded transition font-medium min-h-[44px] flex items-center ${isActive('/contact') ? 'text-blue-600 bg-gray-50' : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
