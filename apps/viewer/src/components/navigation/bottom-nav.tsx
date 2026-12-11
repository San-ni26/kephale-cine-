'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const NAV_ITEMS = [
  {
    href: '/',
    label: 'Accueil',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-kephale-gold' : 'text-gray-400'}`} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 0 : 1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    href: '/films',
    label: 'Films',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-kephale-gold' : 'text-gray-400'}`} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 0 : 1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
      </svg>
    ),
  },
  {
    href: '/series',
    label: 'Séries',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-kephale-gold' : 'text-gray-400'}`} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 0 : 1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
    {
    href: '/recherche',
    label: 'Recherche',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-kephale-gold' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 2.5 : 1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    href: '/compte',
    label: 'Compte',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-kephale-gold' : 'text-gray-400'}`} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 0 : 1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
];

// Sous-menu espaces (apparaît en popup au-dessus de la bottom nav)
const ESPACES = [
  { href: '/espaces/aes',     label: 'AES — Sahel', desc: 'Mali · Burkina Faso · Niger',         color: '#FCD116' },
  { href: '/espaces/fespaco', label: 'FESPACO',      desc: 'Festival Panafricain de Ouagadougou', color: '#FFB300' },
];

export function BottomNav() {
  const pathname = usePathname();
  const [showEspaces, setShowEspaces] = useState(false);

  // Masquer sur les pages player (plein écran)
  if (pathname.startsWith('/watch/')) return null;

  const isEspacesActive = pathname.startsWith('/espaces');

  return (
    <>
      {/* Popup espaces */}
      {showEspaces && (
        <>
          {/* Overlay pour fermer */}
          <div className="fixed inset-0 z-40 md:hidden" onClick={() => setShowEspaces(false)} />

          {/* Menu */}
          <div className="fixed bottom-16 left-0 right-0 z-50 md:hidden px-3 pb-2">
            <div className="rounded-2xl border border-kephale-gold/20 bg-zinc-900/98 backdrop-blur-xl overflow-hidden shadow-2xl">
              <div className="px-4 pt-3 pb-2 border-b border-white/5">
                <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">Espaces thématiques</p>
              </div>
              {ESPACES.map((e, i) => (
                <Link key={e.href} href={e.href}
                  onClick={() => setShowEspaces(false)}
                  className="flex items-center gap-4 px-4 py-4 hover:bg-white/5 transition-colors active:bg-white/10">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${e.color}20`, border: `1px solid ${e.color}30` }}>
                    {i === 0 ? (
                      /* Icône globe (AES) */
                      <svg className="w-5 h-5" style={{ color: e.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      /* Icône trophée (FESPACO) */
                      <svg className="w-5 h-5" style={{ color: e.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15C8.5 15 6 12.5 6 9V4h12v5c0 3.5-2.5 6-6 6z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6H4a2 2 0 000 4h2M18 6h2a2 2 0 010 4h-2" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v4M9 19h6" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white">{e.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{e.desc}</p>
                  </div>
                  <svg className="w-4 h-4 text-gray-600 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Bottom Nav principale */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden
                      bg-kephale-black/95 backdrop-blur-md border-t border-zinc-800
                      safe-area-bottom">
        <div className="flex items-stretch h-16">
          {NAV_ITEMS.map(({ href, label, icon }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className="flex-1 flex flex-col items-center justify-center gap-1 py-2 transition-opacity active:opacity-60"
              >
                {icon(active)}
                <span className={`text-[10px] font-medium leading-none ${active ? 'text-kephale-gold' : 'text-gray-500'}`}>
                  {label}
                </span>
              </Link>
            );
          })}

          {/* Bouton Espaces — séparé des 5 items principaux */}
          <button
            onClick={() => setShowEspaces((v) => !v)}
            className="flex-1 flex flex-col items-center justify-center gap-1 py-2 transition-opacity active:opacity-60 relative"
          >
            {/* Indicateur si un espace est actif */}
            {isEspacesActive && (
              <div className="absolute top-1.5 right-1/4 w-1.5 h-1.5 rounded-full bg-kephale-gold" />
            )}
            {/* Icône globe */}
            <svg className={`w-6 h-6 ${isEspacesActive || showEspaces ? 'text-kephale-gold' : 'text-gray-400'}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className={`text-[10px] font-medium leading-none ${isEspacesActive || showEspaces ? 'text-kephale-gold' : 'text-gray-500'}`}>
              Espaces
            </span>
          </button>
        </div>
        {/* Zone safe area iOS */}
        <div className="bg-kephale-black/95" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }} />
      </nav>
    </>
  );
}
