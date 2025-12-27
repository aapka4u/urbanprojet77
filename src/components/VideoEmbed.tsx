'use client';

import { useState } from 'react';
import Image from 'next/image';

interface VideoEmbedProps {
  youtubeId?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  title: string;
  className?: string;
}

/**
 * Video embed component with YouTube support
 * Shows thumbnail with play button, loads video on click
 */
export function VideoEmbed({
  youtubeId,
  videoUrl,
  thumbnailUrl,
  title,
  className = '',
}: VideoEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (youtubeId) {
    const embedUrl = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;

    if (isPlaying) {
      return (
        <div className={`relative w-full aspect-video ${className} rounded-xl overflow-hidden shadow-2xl`}>
          <iframe
            src={embedUrl}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      );
    }

    const thumbnail = thumbnailUrl || `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;

    return (
      <div
        className={`relative w-full aspect-video cursor-pointer group rounded-xl overflow-hidden shadow-2xl ${className}`}
        onClick={() => setIsPlaying(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsPlaying(true);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Lire la vidéo : ${title}`}
      >
        <Image
          src={thumbnail}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          unoptimized={thumbnail.startsWith('http')}
        />
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
          <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
            <svg
              className="w-10 h-10 text-white ml-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (videoUrl) {
    return (
      <div className={`relative w-full aspect-video ${className} rounded-xl overflow-hidden shadow-2xl`}>
        <video
          src={videoUrl}
          controls
          className="w-full h-full"
          title={title}
        >
          Votre navigateur ne supporte pas la lecture de vidéos.
        </video>
      </div>
    );
  }

  return null;
}

