'use client';

import { Play, Plus, ThumbsUp, Share2, Star, Clock, Calendar, Globe } from 'lucide-react';
import Link from 'next/link';
import { ContentCard } from './content-card';
import type { Content } from './content-row';

// Mock détail film — à brancher sur l'API
const MOCK_FILM = {
  id: 'f-0',
  title: 'Touki Bouki',
  originalTitle: 'Touki Bouki',
  year: 1973,
  duration: 85,
  rating: 4.8,
  votes: 1240,
  genres: ['Drame', 'Romance', 'Classique'],
  countries: ['Sénégal'],
  languages: ['Wolof', 'Français'],
  director: 'Djibril Diop Mambéty',
  synopsis: `Mory, un jeune cow-boy qui monte à moto dans les rues de Dakar, et Anta, une étudiante en quête de liberté, se retrouvent liés par un même rêve : quitter le Sénégal pour Paris, terre promise d'une vie meilleure.

Après avoir volé de l'argent à un riche homme d'affaires, leur plan semble enfin à portée de main. Mais la réalité de leur départ les confronte à leurs véritables désirs et à leur identité africaine.

Chef-d'œuvre absolu du cinéma africain, Touki Bouki est une œuvre visionnaire qui mêle poésie surréaliste, critique sociale et quête identitelle avec une liberté formelle époustouflante.`,
  cast: [
    { name: 'Magaye Niang', role: 'Mory' },
    { name: 'Mareme Niang', role: 'Anta' },
    { name: 'Aminata Fall', role: 'Tante' },
  ],
  classification: 'Tous publics',
};

const SIMILAR: Content[] = [
  { id: 'af-1', title: 'Xala', imageUrl: '', type: 'film', rating: 4.7, year: 1975, duration: 123, genres: ['Comédie'] },
  { id: 'af-2', title: 'Yeelen', imageUrl: '', type: 'film', rating: 4.9, year: 1987, duration: 105, genres: ['Drame'] },
  { id: 'af-3', title: 'Moolaadé', imageUrl: '', type: 'film', rating: 4.9, year: 2004, duration: 124, genres: ['Drame'] },
  { id: 'af-4', title: 'Bamako', imageUrl: '', type: 'film', rating: 4.7, year: 2006, duration: 115, genres: ['Drame'] },
  { id: 'af-5', title: 'Atlantique', imageUrl: '', type: 'film', rating: 4.8, year: 2019, duration: 104, genres: ['Romance'] },
  { id: 'af-6', title: 'La Nuit des Rois', imageUrl: '', type: 'film', rating: 4.7, year: 2021, duration: 93, genres: ['Thriller'] },
];

interface FilmDetailProps {
  id: string;
}

export function FilmDetail({ id }: FilmDetailProps) {
  const film = MOCK_FILM; // En prod : fetch par id

  return (
    <div>
      {/* Bannière hero */}
      <div className="relative h-[70vh] overflow-hidden">
        {/* Fond africain */}
        <div className="absolute inset-0 bg-gradient-to-br from-kephale-purple-dark via-gray-950 to-kephale-black">
          {[500, 380, 270, 170].map((s, i) => (
            <div key={i} className="absolute rounded-full border border-kephale-gold/10"
              style={{ width: s, height: s, top: '50%', right: '10%', transform: 'translateY(-50%)' }} />
          ))}
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-kephale-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-kephale-black via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-kephale-black/80 to-transparent" />

        {/* Contenu hero */}
        <div className="relative h-full flex items-end container-viewer pb-12">
          <div className="max-w-3xl space-y-4 animate-slide-up">
            <div className="flex flex-wrap gap-2">
              {film.genres.map((g) => <span key={g} className="badge badge-gold">{g}</span>)}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold">{film.title}</h1>
            {film.originalTitle !== film.title && (
              <p className="text-gray-400 italic">{film.originalTitle}</p>
            )}
            <div className="flex items-center flex-wrap gap-4 text-sm text-gray-300">
              <span className="flex items-center gap-1 text-kephale-gold font-bold">
                <Star className="w-4 h-4 fill-current" /> {film.rating}/5
                <span className="text-gray-500 font-normal ml-1">({film.votes} avis)</span>
              </span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {film.year}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {Math.floor(film.duration / 60)}h{film.duration % 60 > 0 ? ` ${film.duration % 60}m` : ''}</span>
              <span className="flex items-center gap-1"><Globe className="w-4 h-4" /> {film.countries.join(', ')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Corps de la page */}
      <div className="container-viewer py-10 space-y-14">
        {/* Actions + synopsis */}
        <div className="grid md:grid-cols-3 gap-10">
          {/* Actions */}
          <div className="md:col-span-1 space-y-4">
            <Link href={`/watch/${film.id}`} className="btn-primary w-full flex items-center justify-center gap-2">
              <Play className="w-5 h-5 fill-current" /> Regarder
            </Link>
            <div className="flex gap-3">
              <button className="btn-secondary flex-1 flex items-center justify-center gap-2">
                <Plus className="w-5 h-5" /> Ma liste
              </button>
              <button className="btn-secondary flex-1 flex items-center justify-center gap-2">
                <ThumbsUp className="w-5 h-5" /> J'aime
              </button>
              <button className="btn-secondary px-4 flex items-center justify-center">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Infos rapides */}
            <div className="bg-gray-900 rounded-xl p-5 space-y-3 text-sm">
              <InfoRow label="Réalisateur" value={film.director} />
              <InfoRow label="Langues" value={film.languages.join(', ')} />
              <InfoRow label="Classification" value={film.classification} />
            </div>
          </div>

          {/* Synopsis + casting */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl font-bold mb-3">Synopsis</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                {film.synopsis.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Casting */}
            <div>
              <h2 className="text-xl font-bold mb-4">Distribution</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {film.cast.map((member) => (
                  <div key={member.name} className="bg-gray-900 rounded-lg p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-kephale-gold to-kephale-purple flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {member.name[0]}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm truncate">{member.name}</p>
                      <p className="text-xs text-gray-500 truncate">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Films similaires */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Films similaires</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
            {SIMILAR.map((f, i) => (
              <ContentCard key={f.id} content={f} priority={i < 6} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-gray-500 flex-shrink-0">{label}</span>
      <span className="text-right text-gray-200">{value}</span>
    </div>
  );
}
