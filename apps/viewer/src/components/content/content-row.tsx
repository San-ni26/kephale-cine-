'use client';

import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ContentCard } from './content-card';

export interface Content {
  id: string;
  title: string;
  imageUrl: string;
  type: 'film' | 'serie';
  rating?: number;
  year?: number;
  duration?: number;
  genres?: string[];
}

interface ContentRowProps {
  title: string;
  contents: Content[];
  priority?: boolean;
}

export function ContentRow({ title, contents, priority = false }: ContentRowProps) {
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;

    const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
    const newScrollLeft =
      scrollContainerRef.current.scrollLeft +
      (direction === 'left' ? -scrollAmount : scrollAmount);

    scrollContainerRef.current.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
  };

  return (
    <div className="group relative mb-8 md:mb-12">
      {/* Titre */}
      <h2 className="text-xl md:text-2xl font-bold mb-4 px-4 md:px-8">
        {title}
      </h2>

      {/* Container avec scroll horizontal */}
      <div className="relative">
        {/* Bouton gauche */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-10 w-12 md:w-16 bg-gradient-to-r from-kephale-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 focus-ring"
            aria-label="Défiler vers la gauche"
          >
            <ChevronLeft className="w-8 h-8 md:w-10 md:h-10 text-kephale-gold drop-shadow-lg" />
          </button>
        )}

        {/* Bouton droite */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-10 w-12 md:w-16 bg-gradient-to-l from-kephale-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 focus-ring"
            aria-label="Défiler vers la droite"
          >
            <ChevronRight className="w-8 h-8 md:w-10 md:h-10 text-kephale-gold drop-shadow-lg" />
          </button>
        )}

        {/* Contenu scrollable */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-2 md:gap-4 overflow-x-auto scrollbar-hide px-4 md:px-8 pb-4"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {contents.map((content, index) => (
            <ContentCard
              key={content.id}
              content={content}
              priority={priority && index < 6}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
