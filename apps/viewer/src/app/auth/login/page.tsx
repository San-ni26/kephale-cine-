'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    // TODO: brancher sur l'API /auth/login
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setError('Fonctionnalité bientôt disponible — API en cours d\'intégration.');
  }

  return (
    <main className="min-h-screen bg-kephale-black flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <Link href="/" className="mb-10">
        <span className="text-3xl font-black tracking-tight">
          <span className="text-kephale-gold">KÉPHALÉ</span>
          <span className="text-white"> CINÉ</span>
        </span>
      </Link>

      <div className="w-full max-w-md bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8 backdrop-blur">
        <h1 className="text-2xl font-bold mb-1">Connexion</h1>
        <p className="text-gray-400 text-sm mb-8">Bon retour sur KÉPHALÉ CINÉ</p>

        {error && (
          <div className="mb-5 px-4 py-3 rounded-lg bg-red-900/40 border border-red-700/50 text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">
              Adresse e-mail
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-kephale-gold/60 focus:border-kephale-gold transition-all"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="password" className="text-sm font-medium text-gray-300">
                Mot de passe
              </label>
              <Link href="/auth/mot-de-passe-oublie" className="text-xs text-kephale-gold hover:underline">
                Mot de passe oublié ?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-kephale-gold/60 focus:border-kephale-gold transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-sm transition-all
                       bg-kephale-gold text-black hover:bg-kephale-gold/90 active:scale-[0.98]
                       disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Connexion en cours…
              </span>
            ) : 'Se connecter'}
          </button>
        </form>

        {/* Séparateur */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-zinc-700" />
          <span className="text-xs text-gray-500">ou</span>
          <div className="flex-1 h-px bg-zinc-700" />
        </div>

        {/* SSO Google */}
        <button className="w-full flex items-center justify-center gap-3 py-3 rounded-lg border border-zinc-700
                           bg-zinc-800 hover:bg-zinc-700 text-sm font-medium text-white transition-all">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continuer avec Google
        </button>

        <p className="mt-8 text-center text-sm text-gray-500">
          Pas encore de compte ?{' '}
          <Link href="/auth/inscription" className="text-kephale-gold hover:underline font-medium">
            S&#39;inscrire gratuitement
          </Link>
        </p>
      </div>

      {/* Footer */}
      <p className="mt-8 text-xs text-gray-600">
        &copy; {new Date().getFullYear()} KÉPHALÉ CINÉ. Tous droits réservés.
      </p>
    </main>
  );
}
