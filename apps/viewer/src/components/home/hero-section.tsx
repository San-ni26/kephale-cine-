'use client';

import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface HeroSectionProps {
  title: string;
  description: string;
  imageUrl: string;
  videoUrl?: string;
  genres?: string[];
  rating?: number;
  year?: number;
  contentId?: string;
  contentType?: 'film' | 'serie';
}

export function HeroSection({
  title,
  description,
  imageUrl,
  videoUrl,
  genres = [],
  rating,
  year,
  contentId = '1',
  contentType = 'film',
}: HeroSectionProps) {
  const [isMuted, setIsMuted] = useState(true);
  const hasImage = imageUrl && (imageUrl.startsWith('http://') || imageUrl.startsWith('https://'));

  return (
    <section className="relative h-[80vh] md:h-[90vh] w-full overflow-hidden">
      {/* Fond : image externe ou motif CSS africain */}
      {hasImage ? (
        <div className="absolute inset-0">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-kephale-black via-kephale-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-kephale-black via-transparent to-transparent" />
        </div>
      ) : (
        <HeroBackground />
      )}

      {/* Contenu */}
      <div className="relative h-full flex items-center">
        <div className="container-viewer">
          <div className="max-w-2xl space-y-5 animate-slide-up">
            {/* Badges genres */}
            {genres.length > 0 && (
              <div className="flex items-center flex-wrap gap-2">
                {genres.map((genre) => (
                  <span key={genre} className="badge badge-gold">{genre}</span>
                ))}
              </div>
            )}

            {/* Titre */}
            <h1 className="text-5xl md:text-7xl font-bold leading-none tracking-tight">
              {title}
            </h1>

            {/* Méta */}
            <div className="flex items-center gap-4 text-sm">
              {rating && (
                <span className="text-kephale-gold font-bold text-base">★ {rating}/5</span>
              )}
              {year && <span className="text-gray-400">{year}</span>}
              <span className="px-2 py-0.5 border border-gray-600 text-xs rounded text-gray-400">HD</span>
            </div>

            {/* Description */}
            <p className="text-base md:text-lg text-gray-300 line-clamp-3 leading-relaxed">
              {description}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/watch/${contentId}`}
                className="btn-primary flex items-center gap-2"
              >
                <Play className="w-5 h-5 fill-current" />
                Lecture
              </Link>

              <Link
                href={`/${contentType}s/${contentId}`}
                className="btn-secondary flex items-center gap-2"
              >
                <Info className="w-5 h-5" />
                Plus d'infos
              </Link>

              {videoUrl && (
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="ml-2 p-3 rounded-full border-2 border-gray-600 hover:border-kephale-gold transition-colors"
                  aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Fond artistique africain en CSS pur
function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Dégradé de base */}
      <div className="absolute inset-0 bg-gradient-to-br from-kephale-purple-dark via-gray-950 to-kephale-black" />

      {/* Cercles concentriques (kefiyeh/adinkra) */}
      {[600, 450, 320, 210, 120].map((size, i) => (
        <div
          key={i}
          className="absolute rounded-full border border-kephale-gold/10"
          style={{
            width: size,
            height: size,
            top: '50%',
            right: '-5%',
            transform: `translateY(-50%)`,
          }}
        />
      ))}

      {/* Motif lignes diagonales subtiles */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #D4A64A 0px, #D4A64A 1px, transparent 1px, transparent 24px)',
        }}
      />

      {/* Lueur dorée à droite */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-kephale-gold/5 rounded-full blur-3xl" />
      {/* Lueur violette */}
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-kephale-purple/10 rounded-full blur-3xl" />

      {/* Overlay gauche pour lisibilité du texte */}
      <div className="absolute inset-0 bg-gradient-to-r from-kephale-black via-kephale-black/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-kephale-black via-transparent to-kephale-black/40" />
    </div>
  );
}
