'use client';

import Link from 'next/link';
import { useState } from 'react';

const PLANS = [
  { id: 'essentiel', label: 'Essentiel', price: '2 490', currency: 'XOF', desc: 'HD · 1 écran', color: 'border-zinc-600' },
  { id: 'standard', label: 'Standard', price: '4 490', currency: 'XOF', desc: 'Full HD · 2 écrans', color: 'border-kephale-violet', highlight: true },
  { id: 'premium', label: 'Premium', price: '6 990', currency: 'XOF', desc: '4K · 4 écrans', color: 'border-kephale-gold' },
];

export default function InscriptionPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [plan, setPlan] = useState('standard');
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function updateForm(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    setError('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setStep(3);
  }

  return (
    <main className="min-h-screen bg-kephale-black flex flex-col items-center justify-center px-4 py-16">
      {/* Logo */}
      <Link href="/" className="mb-10">
        <span className="text-3xl font-black tracking-tight">
          <span className="text-kephale-gold">KÉPHALÉ</span>
          <span className="text-white"> CINÉ</span>
        </span>
      </Link>

      {/* Étapes */}
      <div className="flex items-center gap-3 mb-10">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
              ${step >= s ? 'bg-kephale-gold border-kephale-gold text-black' : 'border-zinc-600 text-gray-500'}`}>
              {s}
            </div>
            {s < 3 && <div className={`w-16 h-0.5 ${step > s ? 'bg-kephale-gold' : 'bg-zinc-700'}`} />}
          </div>
        ))}
      </div>

      {/* Étape 1 : Choix du plan */}
      {step === 1 && (
        <div className="w-full max-w-2xl">
          <h1 className="text-2xl font-bold mb-1 text-center">Choisissez votre abonnement</h1>
          <p className="text-gray-400 text-sm mb-8 text-center">Accédez au meilleur du cinéma africain</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {PLANS.map((p) => (
              <button
                key={p.id}
                onClick={() => setPlan(p.id)}
                className={`relative p-5 rounded-xl border-2 text-left transition-all
                  ${plan === p.id ? p.color + ' bg-zinc-800' : 'border-zinc-700 bg-zinc-900 hover:border-zinc-500'}`}
              >
                {p.highlight && plan === p.id && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-kephale-violet text-white text-xs px-3 py-0.5 rounded-full">
                    Populaire
                  </span>
                )}
                <p className="font-bold text-lg">{p.label}</p>
                <p className="text-kephale-gold font-semibold mt-1">
                  {p.price} <span className="text-xs text-gray-400">{p.currency}/mois</span>
                </p>
                <p className="text-xs text-gray-400 mt-2">{p.desc}</p>
              </button>
            ))}
          </div>
          <button
            onClick={() => setStep(2)}
            className="w-full py-3 rounded-lg bg-kephale-gold text-black font-semibold hover:bg-kephale-gold/90 transition-all"
          >
            Continuer avec {PLANS.find((p) => p.id === plan)?.label}
          </button>
        </div>
      )}

      {/* Étape 2 : Informations personnelles */}
      {step === 2 && (
        <div className="w-full max-w-md bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8">
          <h1 className="text-2xl font-bold mb-1">Créer votre compte</h1>
          <p className="text-gray-400 text-sm mb-8">Plan choisi : <span className="text-kephale-gold font-medium">{PLANS.find((p) => p.id === plan)?.label}</span></p>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-lg bg-red-900/40 border border-red-700/50 text-red-300 text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                { id: 'prenom', label: 'Prénom', placeholder: 'Kofi' },
                { id: 'nom', label: 'Nom', placeholder: 'Mensah' },
              ].map(({ id, label, placeholder }) => (
                <div key={id}>
                  <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1.5">{label}</label>
                  <input
                    id={id}
                    type="text"
                    required
                    value={form[id as keyof typeof form]}
                    onChange={(e) => updateForm(id, e.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500
                               focus:outline-none focus:ring-2 focus:ring-kephale-gold/60 focus:border-kephale-gold transition-all text-sm"
                  />
                </div>
              ))}
            </div>

            {[
              { id: 'email', type: 'email', label: 'Adresse e-mail', placeholder: 'vous@exemple.com', auto: 'email' },
              { id: 'password', type: 'password', label: 'Mot de passe', placeholder: 'Minimum 8 caractères', auto: 'new-password' },
              { id: 'confirm', type: 'password', label: 'Confirmer le mot de passe', placeholder: '••••••••', auto: 'new-password' },
            ].map(({ id, type, label, placeholder, auto }) => (
              <div key={id}>
                <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1.5">{label}</label>
                <input
                  id={id}
                  type={type}
                  autoComplete={auto}
                  required
                  minLength={id === 'password' || id === 'confirm' ? 8 : undefined}
                  value={form[id as keyof typeof form]}
                  onChange={(e) => updateForm(id, e.target.value)}
                  placeholder={placeholder}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500
                             focus:outline-none focus:ring-2 focus:ring-kephale-gold/60 focus:border-kephale-gold transition-all text-sm"
                />
              </div>
            ))}

            <p className="text-xs text-gray-500 leading-relaxed">
              En vous inscrivant, vous acceptez nos{' '}
              <Link href="/legal/cgu" className="text-kephale-gold hover:underline">CGU</Link> et notre{' '}
              <Link href="/legal/confidentialite" className="text-kephale-gold hover:underline">politique de confidentialité</Link>.
            </p>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setStep(1)}
                className="flex-1 py-3 rounded-lg border border-zinc-600 text-gray-300 text-sm hover:bg-zinc-800 transition-all">
                Retour
              </button>
              <button type="submit" disabled={loading}
                className="flex-1 py-3 rounded-lg bg-kephale-gold text-black font-semibold text-sm
                           hover:bg-kephale-gold/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all">
                {loading ? 'Création…' : 'Créer mon compte'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Étape 3 : Confirmation */}
      {step === 3 && (
        <div className="w-full max-w-md text-center bg-zinc-900/80 border border-zinc-800 rounded-2xl p-10">
          <div className="w-16 h-16 rounded-full bg-kephale-gold/20 border-2 border-kephale-gold flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-kephale-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-2">Bienvenue, {form.prenom || 'chez vous'} !</h1>
          <p className="text-gray-400 text-sm mb-8">
            Votre compte KÉPHALÉ CINÉ a été créé. Un e-mail de confirmation vous a été envoyé.
          </p>
          <Link href="/profils"
            className="inline-block px-8 py-3 rounded-lg bg-kephale-gold text-black font-semibold hover:bg-kephale-gold/90 transition-all">
            Choisir mon profil
          </Link>
        </div>
      )}

      <p className="mt-8 text-sm text-gray-500">
        Déjà un compte ?{' '}
        <Link href="/auth/login" className="text-kephale-gold hover:underline font-medium">
          Se connecter
        </Link>
      </p>
    </main>
  );
}
