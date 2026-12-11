'use client';

import Link from 'next/link';
import { IconTrophy, IconCalendar } from '@/components/ui/icons';

function EtalonIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="40" rx="18" ry="10" fill="#FFB300" opacity="0.9" />
      <ellipse cx="46" cy="30" rx="8" ry="6" fill="#FFB300" opacity="0.9" />
      <path d="M42 36 L44 28" stroke="#FFB300" strokeWidth="4" strokeLinecap="round" />
      <path d="M24 48 L22 58" stroke="#FFB300" strokeWidth="3" strokeLinecap="round" />
      <path d="M28 50 L27 60" stroke="#FFB300" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 50 L37 60" stroke="#FFB300" strokeWidth="3" strokeLinecap="round" />
      <path d="M40 48 L42 58" stroke="#FFB300" strokeWidth="3" strokeLinecap="round" />
      <path d="M42 26 Q38 20 36 24 Q40 18 44 22 Q46 16 48 20" stroke="#E5A800" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M14 38 Q8 32 10 26 Q6 30 8 24" stroke="#E5A800" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="32" cy="32" r="30" stroke="#FFB300" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
    </svg>
  );
}

function ClapperIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="2" y="6" width="20" height="14" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 10h20M6 6L4 2M10 6L8 2M14 6l-2-4M18 6l-2-4" />
    </svg>
  );
}

const EDITIONS = [
  { annee: 2023, edition: '28e', theme: "Cinémas d'Afrique et de la diaspora", palmares: "L'Envol de Cyrille Masso" },
  { annee: 2021, edition: '27e', theme: "Cinémas d'Afrique : droits, dignité et bien-être", palmares: 'Lingui de Mahamat-Saleh Haroun' },
  { annee: 2019, edition: '26e', theme: "Cinémas d'Afrique et enjeux de société", palmares: "La Femme du Fossoyeur d'Khadar Ayderus" },
  { annee: 2017, edition: '25e', theme: "Cinémas d'Afrique et espaces de liberté", palmares: "Félicité d'Alain Gomis" },
];

export function FespacoHero() {
  return (
    <section className="relative min-h-[75vh] flex flex-col overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,#0d0a1a 0%,#1a0d00 30%,#2d1200 60%,#101010 100%)' }} />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute top-0"
            style={{ left: `${20 + i * 15}%`, width: 1, height: '60%',
              background: 'linear-gradient(to bottom,rgba(255,179,0,0.15),transparent)',
              transform: `rotate(${-10 + i * 5}deg)`, transformOrigin: 'top center' }} />
        ))}
        {[300, 400, 500, 600].map((r, i) => (
          <div key={i} className="absolute rounded-full border"
            style={{ width: r, height: r, top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
              borderColor: `rgba(255,179,0,${0.08 - i * 0.015})` }} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-kephale-black via-transparent to-transparent" />
      </div>

      <div className="relative z-10 container-viewer pt-28 pb-10 flex-1 flex flex-col justify-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-fespaco-or/10 border border-fespaco-or/30 rounded-full text-fespaco-or text-xs font-bold tracking-widest uppercase mb-6 w-fit">
          <ClapperIcon size={14} />
          Festival Panafricain — Depuis 1969
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <EtalonIcon size={72} />
              <div>
                <h1 className="text-4xl md:text-6xl font-black leading-none" style={{ color: '#FFB300' }}>FESPACO</h1>
                <p className="text-gray-300 text-sm mt-1">Festival Panafricain du Cinéma et de la Télévision de Ouagadougou</p>
              </div>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
              Depuis 1969, l&#39;Étalon de Yennenga récompense l&#39;excellence du cinéma africain.
              Le plus grand festival de cinéma du continent, biennal, au cœur du Burkina Faso.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="#palmares"
                className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-black"
                style={{ background: 'linear-gradient(135deg,#FFB300,#E5A800)' }}>
                <IconTrophy className="w-4 h-4" />
                Palmarès
              </Link>
              <Link href="#editions"
                className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm border text-gray-200 hover:text-fespaco-or hover:border-fespaco-or/50 transition-all"
                style={{ borderColor: 'rgba(255,179,0,0.3)' }}>
                Toutes les éditions
              </Link>
              <Link href="#agenda"
                className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm bg-fespaco-terracotta/20 text-fespaco-terracotta border border-fespaco-terracotta/30 hover:bg-fespaco-terracotta/30 transition-all">
                <IconCalendar className="w-4 h-4" />
                Agenda 2025
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 lg:ml-auto">
            {[
              { val: '28',   label: 'Éditions',              color: '#FFB300' },
              { val: '1969', label: 'Fondé en',              color: '#C1440E' },
              { val: '54',   label: 'Nations participantes', color: '#6B8E23' },
              { val: '500+', label: 'Films présentés',       color: '#FFB300' },
            ].map(({ val, label, color }) => (
              <div key={label} className="text-center px-5 py-4 rounded-xl bg-black/40 border border-white/5 backdrop-blur">
                <div className="text-3xl font-black" style={{ color }}>{val}</div>
                <div className="text-xs text-gray-400 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Dernières éditions */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {EDITIONS.map((e) => (
            <Link key={e.annee} href={`/espaces/fespaco/edition/${e.annee}`}
              className="group p-4 rounded-xl border border-white/5 bg-black/30 backdrop-blur hover:border-fespaco-or/40 hover:bg-black/50 transition-all">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-fespaco-or">{e.edition} édition</span>
                <span className="text-xs text-gray-500">· {e.annee}</span>
              </div>
              <p className="text-xs text-gray-400 italic mb-2 line-clamp-1">{e.theme}</p>
              <div className="flex items-center gap-1.5 text-xs text-white/70">
                <IconTrophy className="w-3 h-3 text-fespaco-or flex-shrink-0" />
                <span className="line-clamp-1">{e.palmares}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
