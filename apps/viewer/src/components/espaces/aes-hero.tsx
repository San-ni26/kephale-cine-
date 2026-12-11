'use client';

import Link from 'next/link';

const PAYS = [
  {
    nom: 'Mali', capitale: 'Bamako', code: 'ML',
    couleurs: ['#14B814', '#FCD116', '#CE1126'],
    films: 48, realisateurs: 12,
    description: "Berceau de l'Empire mandingue, le Mali offre une cinématographie enracinée dans l'épopée et le mysticisme.",
  },
  {
    nom: 'Burkina Faso', capitale: 'Ouagadougou', code: 'BF',
    couleurs: ['#EF2B2D', '#009A44', '#FCD116'],
    films: 62, realisateurs: 18,
    description: 'Capitale mondiale du cinéma africain, Ouagadougou abrite le FESPACO et une tradition cinématographique unique.',
  },
  {
    nom: 'Niger', capitale: 'Niamey', code: 'NE',
    couleurs: ['#E05206', '#FFFFFF', '#009A44'],
    films: 31, realisateurs: 8,
    description: "Carrefour des civilisations sahéliennes, le Niger développe une cinématographie sur l'identité et la résistance.",
  },
];

function DrapeauTricolore({ couleurs, size = 48 }: { couleurs: string[]; size?: number }) {
  return (
    <svg width={size * 1.5} height={size} viewBox="0 0 60 40" className="rounded shadow-lg">
      <rect x="0" y="0" width="20" height="40" fill={couleurs[0]} />
      <rect x="20" y="0" width="20" height="40" fill={couleurs[1]} />
      <rect x="40" y="0" width="20" height="40" fill={couleurs[2]} />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function FilmIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
    </svg>
  );
}

export function AesHero() {
  return (
    <section className="relative min-h-[70vh] flex flex-col overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,#0a1a0a 0%,#1a1200 40%,#2a1800 70%,#101010 100%)' }} />
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none">
          <path d="M0 80 Q360 20 720 70 Q1080 120 1440 50 L1440 120 L0 120 Z" fill="#1a0e00" opacity="0.8" />
          <path d="M0 100 Q480 50 960 90 Q1200 110 1440 70 L1440 120 L0 120 Z" fill="#101010" opacity="1" />
        </svg>
        {/* Étoiles fixes */}
        {[
          [8,12],[15,8],[22,18],[30,5],[38,14],[45,9],[52,20],[60,7],
          [67,15],[73,4],[80,11],[88,17],[93,6],[5,25],[42,22],[70,28],
        ].map(([x, y], i) => (
          <div key={i} className="absolute rounded-full bg-white"
            style={{ width: 2, height: 2, top: `${y}%`, left: `${x}%`, opacity: 0.4 }} />
        ))}
        {/* Croissant de lune */}
        <svg className="absolute top-12 right-16 w-14 h-14 opacity-20" viewBox="0 0 64 64">
          <path d="M32 4 C18 4 8 18 8 32 C8 46 18 60 32 60 C22 54 16 44 16 32 C16 20 22 10 32 4Z" fill="#FCD116" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-kephale-black via-transparent to-transparent" />
      </div>

      <div className="relative z-10 container-viewer pt-28 pb-10 flex-1 flex flex-col justify-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-aes-gold/10 border border-aes-gold/30 rounded-full text-aes-gold text-xs font-bold tracking-widest uppercase mb-6 w-fit">
          <GlobeIcon />
          Espace Exclusif KÉPHALÉ CINÉ
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              {PAYS.map((p) => (
                <div key={p.code} className="flex flex-col items-center gap-1">
                  <DrapeauTricolore couleurs={p.couleurs} size={32} />
                  <span className="text-[9px] text-gray-400 font-medium">{p.code}</span>
                </div>
              ))}
              <div className="flex items-center justify-center w-12 h-8 rounded bg-aes-gold/10 border border-aes-gold/30">
                <span className="text-aes-gold text-sm font-black">AES</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-black leading-none mb-4">
              <span className="text-white">Alliance des</span><br />
              <span style={{ color: '#FCD116' }}>États du Sahel</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
              Le cinéma des peuples du Sahel — Mali, Burkina Faso, Niger.
              Une fenêtre sur les cultures, les résistances et les récits d&#39;un continent qui se réinvente.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/espaces/aes#films"
                className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-black"
                style={{ background: 'linear-gradient(135deg,#FCD116,#E5A800)' }}>
                <PlayIcon />
                Explorer les films
              </Link>
              <Link href="/espaces/aes#cineastes"
                className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm border border-aes-green text-aes-green hover:bg-aes-green/10 transition-all">
                <UsersIcon />
                Cinéastes
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 lg:ml-auto">
            {[
              { val: '141', label: 'Films & Séries',    color: '#FCD116' },
              { val: '38',  label: 'Cinéastes',         color: '#14B814' },
              { val: '3',   label: 'Nations',           color: '#CE1126' },
              { val: '60+', label: 'Années de cinéma',  color: '#FCD116' },
            ].map(({ val, label, color }) => (
              <div key={label} className="text-center px-5 py-4 rounded-xl bg-black/40 border border-white/5 backdrop-blur">
                <div className="text-3xl font-black" style={{ color }}>{val}</div>
                <div className="text-xs text-gray-400 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cartes pays */}
      <div className="relative z-10 container-viewer pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PAYS.map((p) => (
            <Link key={p.code} href={`/espaces/aes/${p.code.toLowerCase()}`}
              className="group flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-black/30 backdrop-blur hover:border-aes-gold/40 hover:bg-black/50 transition-all">
              <DrapeauTricolore couleurs={p.couleurs} size={40} />
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-white group-hover:text-aes-gold transition-colors">{p.nom}</h3>
                  <span className="text-xs text-gray-500">{p.capitale}</span>
                </div>
                <p className="text-xs text-gray-400 line-clamp-2">{p.description}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><FilmIcon />{p.films} films</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><UsersIcon />{p.realisateurs} réal.</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
