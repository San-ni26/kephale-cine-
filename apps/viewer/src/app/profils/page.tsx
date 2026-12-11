'use client';

import Link from 'next/link';
import { useState } from 'react';

const AVATAR_COLORS = [
  ['#D4A64A', '#671E84'],
  ['#671E84', '#1a0a2e'],
  ['#D4A64A', '#8B6914'],
  ['#1a6b4a', '#0d3d2a'],
  ['#c0392b', '#7b241c'],
];

const MOCK_PROFILES = [
  { id: '1', name: 'Kwame', colorIdx: 0, isKids: false },
  { id: '2', name: 'Ama', colorIdx: 1, isKids: false },
  { id: '3', name: 'Junior', colorIdx: 3, isKids: true },
];

function ProfileAvatar({ name, colorIdx, size = 'lg' }: { name: string; colorIdx: number; size?: 'sm' | 'lg' }) {
  const [c1, c2] = AVATAR_COLORS[colorIdx % AVATAR_COLORS.length];
  const dim = size === 'lg' ? 120 : 48;
  const fontSize = size === 'lg' ? 40 : 18;
  return (
    <svg width={dim} height={dim} viewBox={`0 0 ${dim} ${dim}`} className="rounded-xl overflow-hidden">
      <defs>
        <linearGradient id={`av-${name}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width={dim} height={dim} fill={`url(#av-${name})`} rx="12" />
      {/* Motif géométrique africain */}
      <circle cx={dim * 0.15} cy={dim * 0.15} r={dim * 0.08} fill="white" fillOpacity="0.15" />
      <circle cx={dim * 0.85} cy={dim * 0.85} r={dim * 0.1} fill="white" fillOpacity="0.1" />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle"
        fontSize={fontSize} fontWeight="bold" fill="white" fontFamily="system-ui">
        {name[0].toUpperCase()}
      </text>
    </svg>
  );
}

export default function ProfilsPage() {
  const [editMode, setEditMode] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-kephale-black flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <Link href="/" className="absolute top-6 left-6 md:left-10">
        <span className="text-xl font-black tracking-tight">
          <span className="text-kephale-gold">KÉPHALÉ</span>
          <span className="text-white"> CINÉ</span>
        </span>
      </Link>

      <h1 className="text-3xl md:text-4xl font-semibold mb-10 text-center">
        {editMode ? 'Gérer les profils' : 'Qui regarde ?'}
      </h1>

      <div className="flex flex-wrap justify-center gap-6 mb-12">
        {MOCK_PROFILES.map((p) => (
          <div key={p.id} className="flex flex-col items-center gap-3 group cursor-pointer"
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}>
            {editMode ? (
              <Link href={`/profils/${p.id}/modifier`} className="relative">
                <div className={`rounded-xl overflow-hidden transition-all ring-2 ${hovered === p.id ? 'ring-white' : 'ring-transparent'} opacity-60`}>
                  <ProfileAvatar name={p.name} colorIdx={p.colorIdx} />
                </div>
                <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/40">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" />
                  </svg>
                </div>
              </Link>
            ) : (
              <Link href="/">
                <div className={`rounded-xl overflow-hidden transition-all ring-2
                  ${hovered === p.id ? 'ring-white scale-105' : 'ring-transparent'}`}
                  style={{ transition: 'transform 0.15s, ring 0.15s' }}>
                  <ProfileAvatar name={p.name} colorIdx={p.colorIdx} />
                </div>
              </Link>
            )}
            <span className={`text-sm transition-colors ${hovered === p.id ? 'text-white' : 'text-gray-400'}`}>
              {p.name}
              {p.isKids && (
                <span className="ml-1.5 px-1.5 py-0.5 bg-kephale-gold/20 text-kephale-gold text-xs rounded">Junior</span>
              )}
            </span>
          </div>
        ))}

        {/* Ajouter un profil */}
        {!editMode && MOCK_PROFILES.length < 5 && (
          <Link href="/profils/nouveau"
            className="flex flex-col items-center gap-3 group cursor-pointer"
            onMouseEnter={() => setHovered('new')}
            onMouseLeave={() => setHovered(null)}>
            <div className={`w-[120px] h-[120px] rounded-xl border-2 border-dashed flex items-center justify-center transition-all
              ${hovered === 'new' ? 'border-white bg-zinc-800' : 'border-zinc-600 bg-zinc-900'}`}>
              <svg className={`w-10 h-10 transition-colors ${hovered === 'new' ? 'text-white' : 'text-gray-500'}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className={`text-sm transition-colors ${hovered === 'new' ? 'text-white' : 'text-gray-500'}`}>
              Ajouter un profil
            </span>
          </Link>
        )}
      </div>

      <button
        onClick={() => setEditMode((v) => !v)}
        className="px-8 py-2.5 rounded border border-zinc-500 text-gray-300 text-sm font-medium
                   hover:border-white hover:text-white transition-all"
      >
        {editMode ? 'Terminer' : 'Gérer les profils'}
      </button>
    </main>
  );
}
