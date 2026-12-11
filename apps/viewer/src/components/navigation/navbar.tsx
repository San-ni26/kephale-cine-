'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Bell, User, ChevronDown } from 'lucide-react';

const navLinks: { href: string; label: string; special?: boolean }[] = [
  { href: '/',                label: 'Accueil' },
  { href: '/films',           label: 'Films' },
  { href: '/series',          label: 'Séries' },
  { href: '/espaces/aes',     label: 'AES',     special: true },
  { href: '/espaces/fespaco', label: 'FESPACO', special: true },
  { href: '/nouveautes',      label: 'Nouveautés' },
  { href: '/ma-liste',        label: 'Ma liste' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-kephale-black/95 backdrop-blur-md'
          : 'bg-gradient-to-b from-kephale-black/80 to-transparent'
      }`}
    >
      <div className="container-viewer">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2 focus-ring rounded">
              <div className="text-2xl md:text-3xl font-bold text-gradient-gold">
                KÉPHALÉ CINÉ
              </div>
            </Link>

            {/* Navigation desktop */}
            <ul className="hidden lg:flex items-center space-x-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm font-medium transition-all focus-ring rounded px-2 py-1 ${
                      link.special
                        ? pathname.startsWith(link.href)
                          ? 'text-kephale-gold bg-kephale-gold/10 border border-kephale-gold/30'
                          : 'text-kephale-gold/80 hover:text-kephale-gold hover:bg-kephale-gold/10 border border-kephale-gold/20'
                        : pathname === link.href
                        ? 'text-kephale-gold'
                        : 'text-gray-300 hover:text-kephale-gold'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Recherche */}
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 hover:text-kephale-gold transition-colors focus-ring rounded"
              aria-label="Rechercher"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Notifications */}
            <button
              className="hidden md:block p-2 hover:text-kephale-gold transition-colors focus-ring rounded relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-kephale-gold rounded-full" />
            </button>

            {/* Profil */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 p-2 hover:text-kephale-gold transition-colors focus-ring rounded"
                aria-label="Menu profil"
              >
                <div className="w-8 h-8 rounded bg-gradient-purple flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <ChevronDown
                  className={`hidden md:block w-4 h-4 transition-transform ${
                    showProfileMenu ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Menu profil */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-gray-900 border border-gray-800 rounded-lg shadow-xl animate-slide-down">
                  <div className="py-2">
                    <Link
                      href="/profils"
                      className="block px-4 py-2 hover:bg-gray-800 transition-colors"
                    >
                      Gérer les profils
                    </Link>
                    <Link
                      href="/compte"
                      className="block px-4 py-2 hover:bg-gray-800 transition-colors"
                    >
                      Mon compte
                    </Link>
                    <Link
                      href="/abonnement"
                      className="block px-4 py-2 hover:bg-gray-800 transition-colors"
                    >
                      Abonnement
                    </Link>
                    <hr className="my-2 border-gray-800" />
                    <div className="px-4 py-1">
                      <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">Espaces thématiques</p>
                    </div>
                    <Link href="/espaces/aes" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-800 transition-colors text-kephale-gold/90">
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      AES — Sahel
                    </Link>
                    <Link href="/espaces/fespaco" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-800 transition-colors text-kephale-gold/90">
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15C8.5 15 6 12.5 6 9V4h12v5c0 3.5-2.5 6-6 6zM6 6H4a2 2 0 000 4h2M18 6h2a2 2 0 010 4h-2M12 15v4M9 19h6" />
                      </svg>
                      FESPACO
                    </Link>
                    <hr className="my-2 border-gray-800" />
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-800 transition-colors"
                    >
                      Se déconnecter
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Barre de recherche expandable */}
        {showSearch && (
          <div className="pb-4 animate-slide-down">
            <form
              action="/recherche"
              method="get"
              className="relative max-w-2xl mx-auto"
              onSubmit={(e) => {
                e.preventDefault();
                const q = (e.currentTarget.elements.namedItem('q') as HTMLInputElement)?.value;
                if (q) window.location.href = `/recherche?q=${encodeURIComponent(q)}`;
                else window.location.href = '/recherche';
              }}
            >
              <input
                name="q"
                type="text"
                placeholder="Rechercher un film, une série, un acteur…"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-12 pr-4 py-3 text-white
                           placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-kephale-gold/60 focus:border-kephale-gold"
                autoFocus
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            </form>
          </div>
        )}
      </div>
    </nav>
  );
}
