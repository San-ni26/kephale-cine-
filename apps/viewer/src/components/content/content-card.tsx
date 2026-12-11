'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Play, Plus, ThumbsUp, ChevronDown, Check } from 'lucide-react';
import type { Content } from './content-row';

interface ContentCardProps {
  content: Content;
  priority?: boolean;
  /** 'row' (défaut) : largeur fixe pour carousel | 'grid' : w-full pour grille responsive */
  variant?: 'row' | 'grid';
}

// Gradients africains pour les placeholders
const GRADIENTS = [
  'linear-gradient(135deg, #D4A64A 0%, #671E84 100%)',
  'linear-gradient(135deg, #8B1A1A 0%, #D4461C 100%)',
  'linear-gradient(135deg, #1A5276 0%, #2E8B57 100%)',
  'linear-gradient(135deg, #6B2C9B 0%, #D4A64A 100%)',
  'linear-gradient(135deg, #2C3E50 0%, #E74C3C 100%)',
  'linear-gradient(135deg, #1B4F72 0%, #8E44AD 100%)',
  'linear-gradient(135deg, #145A32 0%, #D4A64A 100%)',
  'linear-gradient(135deg, #4A235A 0%, #C0392B 100%)',
];

function idToGradient(id: string) {
  const n = id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return GRADIENTS[n % GRADIENTS.length];
}

function CardPlaceholder({ id, title }: { id: string; title: string }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-end p-4"
      style={{ background: idToGradient(id) }}
    >
      {/* Motif géométrique africain */}
      <div className="absolute inset-0 opacity-10">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute border-2 border-white rounded-full"
            style={{
              width: `${(i + 1) * 60}px`,
              height: `${(i + 1) * 60}px`,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>
      <span className="relative text-xs font-bold text-white/80 text-center line-clamp-2">
        {title}
      </span>
    </div>
  );
}

export function ContentCard({ content, priority = false, variant = 'row' }: ContentCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isInList, setIsInList] = useState(false);
  const [imgError, setImgError] = useState(false);

  const isExternalImage =
    content.imageUrl.startsWith('http://') ||
    content.imageUrl.startsWith('https://');

  const handleAddToList = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsInList(!isInList);
  };

  return (
    <Link
      href={`/${content.type}s/${content.id}`}
      className={variant === 'grid' ? 'w-full group' : 'flex-shrink-0 w-40 md:w-52 lg:w-60 group'}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-gray-850 transition-transform duration-300 group-hover:scale-105 group-hover:z-10 group-hover:shadow-2xl">

        {/* Image ou placeholder */}
        {isExternalImage && !imgError ? (
          <Image
            src={content.imageUrl}
            alt={content.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            priority={priority}
            onError={() => setImgError(true)}
          />
        ) : (
          <CardPlaceholder id={content.id} title={content.title} />
        )}

        {/* Overlay dégradé au hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Contenu au survol */}
        {isHovered && (
          <div className="absolute inset-0 p-3 flex flex-col justify-end">
            {/* Actions rapides */}
            <div className="flex items-center gap-2 mb-2">
              <button
                className="w-9 h-9 rounded-full bg-white hover:bg-white/90 flex items-center justify-center transition-colors shadow-lg"
                aria-label="Lecture"
                onClick={(e) => e.preventDefault()}
              >
                <Play className="w-4 h-4 text-black fill-current ml-0.5" />
              </button>

              <button
                onClick={handleAddToList}
                className="w-8 h-8 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors"
                aria-label={isInList ? 'Retirer de ma liste' : 'Ajouter à ma liste'}
              >
                {isInList
                  ? <Check className="w-4 h-4 text-kephale-gold" />
                  : <Plus className="w-4 h-4" />}
              </button>

              <button
                className="w-8 h-8 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors"
                onClick={(e) => e.preventDefault()}
                aria-label="J'aime"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
              </button>

              <button
                className="ml-auto w-8 h-8 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors"
                onClick={(e) => e.preventDefault()}
                aria-label="Plus d'informations"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Titre */}
            <p className="text-sm font-semibold line-clamp-2 mb-1">
              {content.title}
            </p>

            {/* Méta */}
            <div className="flex items-center gap-2 text-xs text-gray-300">
              {content.rating && (
                <span className="text-kephale-gold font-bold">{content.rating}/5</span>
              )}
              {content.year && <span>{content.year}</span>}
              {content.duration && (
                <span>{Math.floor(content.duration / 60)}h{content.duration % 60 > 0 ? ` ${content.duration % 60}m` : ''}</span>
              )}
            </div>

            {/* Genres */}
            {content.genres && content.genres.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1.5">
                {content.genres.slice(0, 2).map((g) => (
                  <span key={g} className="text-xs px-1.5 py-0.5 rounded bg-gray-800/80 text-gray-300">
                    {g}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
