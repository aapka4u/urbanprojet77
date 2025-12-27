'use client';

import { useConsent } from '@/hooks/useConsent';
import { useState, useEffect } from 'react';

export function ConsentBanner() {
  const { needsConsent, acceptConsent, rejectConsent, isLoading } = useConsent();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isLoading && needsConsent) {
      setIsVisible(true);
    }
  }, [needsConsent, isLoading]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white border-t-2 border-gray-300 shadow-2xl md:bottom-4 md:left-4 md:right-auto md:max-w-md md:rounded-lg">
      <div className="container mx-auto px-4 py-4 md:p-6">
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Gestion des cookies
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Ce site utilise des cookies pour améliorer votre expérience et analyser le trafic.
              En continuant à naviguer, vous acceptez notre utilisation des cookies conformément à notre{' '}
              <a
                href="/politique-confidentialite"
                className="text-blue-600 hover:text-blue-700 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                politique de confidentialité
              </a>
              .
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                acceptConsent();
                setIsVisible(false);
              }}
              className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-center"
            >
              Accepter
            </button>
            <button
              onClick={() => {
                rejectConsent();
                setIsVisible(false);
              }}
              className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition text-center"
            >
              Refuser
            </button>
          </div>

          <p className="text-xs text-gray-500 text-center">
            Vous pouvez modifier vos préférences à tout moment dans les{' '}
            <a
              href="/politique-confidentialite"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              paramètres de confidentialité
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default ConsentBanner;

