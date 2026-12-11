'use client';

import { Navbar } from '@/components/navigation/navbar';
import { useState } from 'react';

const PLANS = [
  {
    id: 'essentiel',
    nom: 'Essentiel',
    prix_mensuel: 2490,
    prix_annuel: 24900,
    devise: 'XOF',
    couleur: 'border-zinc-600',
    badge: null,
    description: 'Parfait pour découvrir KÉPHALÉ CINÉ',
    avantages: [
      { ok: true, text: 'Accès à tout le catalogue' },
      { ok: true, text: 'Qualité HD (720p)' },
      { ok: true, text: '1 écran simultané' },
      { ok: true, text: 'Sous-titres disponibles' },
      { ok: false, text: 'Full HD (1080p)' },
      { ok: false, text: '4K Ultra HD' },
      { ok: false, text: 'Téléchargement hors-ligne' },
      { ok: false, text: 'Profils multiples' },
    ],
  },
  {
    id: 'standard',
    nom: 'Standard',
    prix_mensuel: 4490,
    prix_annuel: 44900,
    devise: 'XOF',
    couleur: 'border-kephale-violet',
    badge: 'Le plus populaire',
    description: 'L\'équilibre idéal qualité / prix',
    avantages: [
      { ok: true, text: 'Accès à tout le catalogue' },
      { ok: true, text: 'Qualité HD (720p)' },
      { ok: true, text: '2 écrans simultanés' },
      { ok: true, text: 'Sous-titres disponibles' },
      { ok: true, text: 'Full HD (1080p)' },
      { ok: true, text: 'Téléchargement hors-ligne' },
      { ok: false, text: '4K Ultra HD' },
      { ok: false, text: 'Profils multiples (jusqu\'à 5)' },
    ],
  },
  {
    id: 'premium',
    nom: 'Premium',
    prix_mensuel: 6990,
    prix_annuel: 69900,
    devise: 'XOF',
    couleur: 'border-kephale-gold',
    badge: 'Meilleure expérience',
    description: 'L\'expérience KÉPHALÉ CINÉ absolue',
    avantages: [
      { ok: true, text: 'Accès à tout le catalogue' },
      { ok: true, text: 'Qualité HD (720p)' },
      { ok: true, text: '4 écrans simultanés' },
      { ok: true, text: 'Sous-titres disponibles' },
      { ok: true, text: 'Full HD (1080p)' },
      { ok: true, text: 'Téléchargement hors-ligne' },
      { ok: true, text: '4K Ultra HD' },
      { ok: true, text: 'Profils multiples (jusqu\'à 5)' },
    ],
  },
];

const FAQ = [
  { q: 'Puis-je annuler mon abonnement à tout moment ?', r: 'Oui. Vous pouvez annuler quand vous le souhaitez, sans frais ni engagement. Votre accès reste actif jusqu\'à la fin de la période payée.' },
  { q: 'Quels modes de paiement sont acceptés ?', r: 'Nous acceptons Mobile Money (Orange Money, Wave, MTN), carte bancaire Visa/Mastercard et paiement par virement.' },
  { q: 'Puis-je partager mon compte ?', r: 'Chaque abonnement permet plusieurs profils. Le nombre d\'écrans simultanés dépend de votre plan.' },
  { q: 'Y a-t-il une période d\'essai ?', r: 'Oui ! Profitez de 7 jours gratuits lors de votre première inscription, sans engagement.' },
  { q: 'Le contenu est-il disponible en Afrique subsaharienne ?', r: 'KÉPHALÉ CINÉ est disponible dans 54 pays africains, avec du contenu adapté à chaque région.' },
];

function formatPrix(val: number, devise: string) {
  return `${val.toLocaleString('fr-FR')} ${devise}`;
}

export default function AbonnementPage() {
  const [periode, setPeriode] = useState<'mensuel' | 'annuel'>('mensuel');
  const [planActif, setPlanActif] = useState('standard');
  const [faqOuverte, setFaqOuverte] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-kephale-black">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 container-viewer text-center">
        <div className="inline-block px-4 py-1.5 bg-kephale-gold/10 border border-kephale-gold/30 rounded-full text-kephale-gold text-xs font-semibold tracking-widest uppercase mb-6">
          7 jours gratuits sans engagement
        </div>
        <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
          Choisissez votre<br />
          <span className="text-gradient-gold">plan KÉPHALÉ CINÉ</span>
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto text-lg">
          Accédez au meilleur du cinéma africain avec une qualité premium.
        </p>

        {/* Toggle mensuel / annuel */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button onClick={() => setPeriode('mensuel')}
            className={`text-sm font-medium transition-colors ${periode === 'mensuel' ? 'text-white' : 'text-gray-500'}`}>
            Mensuel
          </button>
          <button
            onClick={() => setPeriode(periode === 'mensuel' ? 'annuel' : 'mensuel')}
            className="relative w-12 h-6 rounded-full bg-kephale-gold flex items-center px-1 transition-all">
            <span className={`w-4 h-4 rounded-full bg-black transition-all ${periode === 'annuel' ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <button onClick={() => setPeriode('annuel')}
            className={`text-sm font-medium transition-colors ${periode === 'annuel' ? 'text-white' : 'text-gray-500'}`}>
            Annuel
            <span className="ml-2 px-2 py-0.5 bg-green-900/50 text-green-400 text-xs rounded-full">-20%</span>
          </button>
        </div>
      </section>

      {/* Plans */}
      <section className="container-viewer pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan) => {
            const prix = periode === 'mensuel' ? plan.prix_mensuel : Math.round(plan.prix_annuel / 12);
            const isActive = planActif === plan.id;
            return (
              <div key={plan.id}
                className={`relative rounded-2xl border-2 p-6 transition-all cursor-pointer
                  ${isActive ? plan.couleur + ' bg-zinc-900' : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-600'}`}
                onClick={() => setPlanActif(plan.id)}>

                {plan.badge && (
                  <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold
                    ${plan.id === 'premium' ? 'bg-kephale-gold text-black' : 'bg-kephale-violet text-white'}`}>
                    {plan.badge}
                  </div>
                )}

                <h2 className="text-xl font-bold mb-1">{plan.nom}</h2>
                <p className="text-gray-400 text-sm mb-5">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-3xl font-black">{formatPrix(prix, plan.devise)}</span>
                  <span className="text-gray-400 text-sm">/mois</span>
                  {periode === 'annuel' && (
                    <p className="text-xs text-green-400 mt-1">
                      Soit {formatPrix(plan.prix_annuel, plan.devise)}/an — économisez {formatPrix(plan.prix_mensuel * 12 - plan.prix_annuel, plan.devise)}
                    </p>
                  )}
                </div>

                <ul className="space-y-2.5 mb-8">
                  {plan.avantages.map((a, i) => (
                    <li key={i} className={`flex items-center gap-2.5 text-sm ${a.ok ? 'text-gray-200' : 'text-gray-600'}`}>
                      {a.ok ? (
                        <svg className="w-4 h-4 text-kephale-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 text-zinc-700 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                      {a.text}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-lg font-semibold text-sm transition-all
                    ${isActive
                      ? plan.id === 'premium' ? 'bg-kephale-gold text-black hover:bg-kephale-gold/90'
                        : plan.id === 'standard' ? 'bg-kephale-violet text-white hover:bg-kephale-violet/90'
                        : 'bg-white text-black hover:bg-gray-200'
                      : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'}`}
                >
                  {isActive ? 'Commencer l\'essai gratuit' : 'Choisir ce plan'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Comparaison complète */}
      <section className="container-viewer pb-20">
        <h2 className="text-2xl font-bold mb-8 text-center">Comparaison complète</h2>
        <div className="overflow-x-auto rounded-2xl border border-zinc-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left p-4 text-gray-400 font-medium">Fonctionnalité</th>
                {PLANS.map((p) => (
                  <th key={p.id} className={`p-4 text-center font-semibold ${planActif === p.id ? 'text-kephale-gold' : 'text-white'}`}>
                    {p.nom}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Qualité vidéo', 'HD', 'Full HD', '4K'],
                ['Écrans simultanés', '1', '2', '4'],
                ['Profils', '1', '3', '5'],
                ['Téléchargements', '—', '25/mois', 'Illimité'],
                ['Dolby Atmos',                 '—', '—', 'oui'],
                ['Accès anticipé aux originals', '—', '—', 'oui'],
                ['Support prioritaire',          '—', '—', 'oui'],
              ].map(([feature, ...vals]) => (
                <tr key={feature} className="border-b border-zinc-800/50 hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-gray-400">{feature}</td>
                  {vals.map((v, i) => (
                    <td key={i} className="p-4 text-center text-gray-200">{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Méthodes de paiement */}
      <section className="container-viewer pb-20">
        <h2 className="text-2xl font-bold mb-6 text-center">Paiements sécurisés</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {['Orange Money', 'Wave', 'MTN Mobile Money', 'Visa', 'Mastercard'].map((m) => (
            <div key={m} className="px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-gray-300 font-medium">
              {m}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-viewer pb-24 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 text-center">Questions fréquentes</h2>
        <div className="space-y-3">
          {FAQ.map((item, i) => (
            <div key={i} className="border border-zinc-800 rounded-xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-5 text-left hover:bg-zinc-900/50 transition-colors"
                onClick={() => setFaqOuverte(faqOuverte === i ? null : i)}>
                <span className="font-medium text-sm">{item.q}</span>
                <svg className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${faqOuverte === i ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {faqOuverte === i && (
                <div className="px-5 pb-5 text-sm text-gray-400 leading-relaxed">{item.r}</div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
