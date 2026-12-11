'use client';

import { Navbar } from '@/components/navigation/navbar';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';

const CATALOGUE = [
  { id: 'f1',  title: 'La Nuit des Rois',      type: 'film',  genres: ['Drame', 'Thriller'],    annee: 2021, note: 4.7, pays: "Côte d'Ivoire" },
  { id: 'f2',  title: 'Atlantique',             type: 'film',  genres: ['Drame', 'Romance'],     annee: 2019, note: 4.8, pays: 'Sénégal' },
  { id: 'f3',  title: 'Lingui',                 type: 'film',  genres: ['Drame'],                annee: 2021, note: 4.6, pays: 'Tchad' },
  { id: 'f4',  title: 'Supa Modo',              type: 'film',  genres: ['Drame', 'Famille'],     annee: 2018, note: 4.5, pays: 'Kenya' },
  { id: 'f5',  title: 'Félicité',               type: 'film',  genres: ['Drame', 'Musical'],     annee: 2017, note: 4.4, pays: 'RDC' },
  { id: 'f6',  title: 'Moolaadé',               type: 'film',  genres: ['Drame'],                annee: 2004, note: 4.9, pays: 'Sénégal' },
  { id: 'f7',  title: 'Pumzi',                  type: 'film',  genres: ['Sci-Fi'],               annee: 2009, note: 4.5, pays: 'Kenya' },
  { id: 'f8',  title: 'Beats of the Antonov',   type: 'film',  genres: ['Documentaire'],         annee: 2014, note: 4.2, pays: 'Soudan' },
  { id: 'f9',  title: 'Touki Bouki',            type: 'film',  genres: ['Drame'],                annee: 1973, note: 4.7, pays: 'Sénégal' },
  { id: 'f10', title: 'Yeelen',                 type: 'film',  genres: ['Drame', 'Mystique'],    annee: 1987, note: 4.8, pays: 'Mali' },
  { id: 's1',  title: 'Dakar 2050',             type: 'serie', genres: ['Sci-Fi', 'Thriller'],   annee: 2023, note: 4.8, pays: 'Sénégal' },
  { id: 's2',  title: 'Nollywood Nights',        type: 'serie', genres: ['Drame', 'Romance'],     annee: 2022, note: 4.6, pays: 'Nigeria' },
  { id: 's3',  title: 'Les Héritiers du Roi',   type: 'serie', genres: ['Historique', 'Drame'],  annee: 2021, note: 4.7, pays: 'Ghana' },
  { id: 's4',  title: 'Street Lagos',           type: 'serie', genres: ['Crime', 'Thriller'],    annee: 2022, note: 4.5, pays: 'Nigeria' },
  { id: 's5',  title: 'Bamako Blues',           type: 'serie', genres: ['Drame', 'Musical'],     annee: 2022, note: 4.7, pays: 'Mali' },
  { id: 's6',  title: 'Kinshasa Connexion',     type: 'serie', genres: ['Crime', 'Thriller'],    annee: 2021, note: 4.4, pays: 'RDC' },
];

const SUGGESTIONS = ['Sénégal', 'Nigeria', 'Sci-Fi', 'Documentaire', 'Drame', '4K', 'Moolaadé'];
type Item = typeof CATALOGUE[0];

function StarIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function ResultCard({ item }: { item: Item }) {
  const href = `/${item.type === 'film' ? 'films' : 'series'}/${item.id}`;
  const [c1, c2] = item.type === 'film' ? ['#1a0a2e', '#D4A64A'] : ['#0d3d2a', '#671E84'];

  return (
    <Link href={href} className="flex gap-4 p-3 rounded-xl hover:bg-zinc-900 transition-colors group">
      <div className="flex-shrink-0 w-20 h-28 rounded-lg overflow-hidden"
        style={{ background: `linear-gradient(160deg, ${c1}, ${c2})` }}>
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-white/20 text-2xl font-black">{item.title[0]}</span>
        </div>
      </div>

      <div className="flex-1 min-w-0 py-1">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium
            ${item.type === 'film' ? 'bg-kephale-gold/20 text-kephale-gold' : 'bg-kephale-violet/30 text-purple-300'}`}>
            {item.type === 'film' ? 'Film' : 'Série'}
          </span>
          <span className="text-xs text-gray-500">{item.annee}</span>
          <span className="text-xs text-gray-500">· {item.pays}</span>
        </div>
        <h3 className="font-semibold text-white group-hover:text-kephale-gold transition-colors line-clamp-1">
          {item.title}
        </h3>
        <div className="flex items-center gap-1 mt-1">
          <StarIcon />
          <span className="text-xs text-gray-300">{item.note}</span>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {item.genres.slice(0, 3).map((g) => (
            <span key={g} className="text-xs px-2 py-0.5 bg-zinc-800 text-gray-400 rounded-full">{g}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export default function RecherchePage() {
  const [query, setQuery]   = useState('');
  const [filtre, setFiltre] = useState<'tous' | 'film' | 'serie'>('tous');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const resultats = query.length >= 2
    ? CATALOGUE.filter((item) => {
        const q = query.toLowerCase();
        const matchQuery =
          item.title.toLowerCase().includes(q) ||
          item.pays.toLowerCase().includes(q) ||
          item.genres.some((g) => g.toLowerCase().includes(q));
        const matchFiltre = filtre === 'tous' || item.type === filtre;
        return matchQuery && matchFiltre;
      })
    : [];

  const hasResults = resultats.length > 0;
  const hasQuery   = query.length >= 2;

  return (
    <main className="min-h-screen bg-kephale-black">
      <Navbar />

      <div className="pt-28 pb-8 container-viewer max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Rechercher</h1>

        {/* Barre */}
        <div className="relative mb-6">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input ref={inputRef} type="text" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Titre, réalisateur, genre, pays…"
            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-12 pr-12 py-4 text-white text-lg
                       placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-kephale-gold/60 focus:border-kephale-gold transition-all" />
          {query && (
            <button onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Filtres */}
        <div className="flex gap-2 mb-8">
          {(['tous', 'film', 'serie'] as const).map((v) => (
            <button key={v} onClick={() => setFiltre(v)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all
                ${filtre === v ? 'bg-kephale-gold text-black' : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'}`}>
              {v === 'tous' ? 'Tout' : v === 'film' ? 'Films' : 'Séries'}
            </button>
          ))}
        </div>

        {/* Résultats */}
        {hasQuery && hasResults && (
          <div>
            <p className="text-sm text-gray-500 mb-4">
              {resultats.length} résultat{resultats.length > 1 ? 's' : ''} pour &quot;{query}&quot;
            </p>
            <div className="space-y-1">
              {resultats.map((item) => <ResultCard key={item.id} item={item} />)}
            </div>
          </div>
        )}

        {hasQuery && !hasResults && (
          <div className="text-center py-16">
            <svg className="w-14 h-14 mx-auto mb-4 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
              <rect x="2" y="6" width="20" height="14" rx="2" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2 10h20M6 6L4 2M10 6L8 2M14 6l-2-4M18 6l-2-4" />
            </svg>
            <h3 className="text-lg font-semibold mb-2">Aucun résultat pour &quot;{query}&quot;</h3>
            <p className="text-gray-500 text-sm">Essayez un autre titre, genre ou pays.</p>
          </div>
        )}

        {!hasQuery && (
          <div>
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Recherches populaires</h2>
            <div className="flex flex-wrap gap-2 mb-12">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => setQuery(s)}
                  className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700 text-sm text-gray-300
                             hover:border-kephale-gold hover:text-kephale-gold transition-all">
                  {s}
                </button>
              ))}
            </div>

            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Genres</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { nom: 'Drame',       couleur: '#1a0a2e,#671E84' },
                { nom: 'Sci-Fi',      couleur: '#0d3d2a,#1a6b4a' },
                { nom: 'Thriller',    couleur: '#3d0a0a,#8B1A1A' },
                { nom: 'Documentaire',couleur: '#1a1a0a,#6b5c1a' },
                { nom: 'Comédie',     couleur: '#0a2a3d,#1a6b8a' },
                { nom: 'Romance',     couleur: '#3d0a2a,#8B1A5A' },
              ].map(({ nom, couleur }) => (
                <button key={nom} onClick={() => setQuery(nom)}
                  className="relative h-16 rounded-xl overflow-hidden hover:scale-[1.02] transition-transform flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${couleur})` }}>
                  <span className="font-semibold text-white text-sm">{nom}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
