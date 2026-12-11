'use client';

import { Navbar } from '@/components/navigation/navbar';
import Link from 'next/link';
import { useState } from 'react';
import {
  IconUser, IconCreditCard, IconLock, IconBell,
  IconGlobe, IconHistory, IconLogout, IconCheck,
} from '@/components/ui/icons';

const SECTIONS = [
  { id: 'profil',        label: 'Profil',           Icon: IconUser },
  { id: 'abonnement',    label: 'Abonnement',        Icon: IconCreditCard },
  { id: 'securite',      label: 'Sécurité',          Icon: IconLock },
  { id: 'notifications', label: 'Notifications',     Icon: IconBell },
  { id: 'langue',        label: 'Langue & région',   Icon: IconGlobe },
  { id: 'historique',    label: 'Historique',        Icon: IconHistory },
];

const MOCK_USER = {
  nom: 'Mensah',
  prenom: 'Kwame',
  email: 'kwame.mensah@exemple.com',
  telephone: '+225 07 00 00 000',
  pays: "Côte d'Ivoire",
  plan: 'Standard',
  prochainRenouvellement: '15 janvier 2027',
  prixMensuel: '4 490 XOF',
};

function SectionProfil() {
  const [nom, setNom] = useState(MOCK_USER.nom);
  const [prenom, setPrenom] = useState(MOCK_USER.prenom);
  const [email] = useState(MOCK_USER.email);
  const [tel, setTel] = useState(MOCK_USER.telephone);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Informations personnelles</h2>
        <p className="text-gray-400 text-sm">Gérez vos informations de compte.</p>
      </div>

      <div className="flex items-center gap-5">
        <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black"
          style={{ background: 'linear-gradient(135deg, #D4A64A, #671E84)' }}>
          {prenom[0]}{nom[0]}
        </div>
        <div>
          <button className="text-sm text-kephale-gold hover:underline">Modifier la photo</button>
          <p className="text-xs text-gray-500 mt-0.5">JPG, PNG ou GIF · Max 5 Mo</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {[
          { id: 'prenom', label: 'Prénom', value: prenom, onChange: setPrenom },
          { id: 'nom',    label: 'Nom',    value: nom,    onChange: setNom },
        ].map(({ id, label, value, onChange }) => (
          <div key={id}>
            <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
            <input type="text" value={value} onChange={(e) => onChange(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white text-sm
                         focus:outline-none focus:ring-2 focus:ring-kephale-gold/60 focus:border-kephale-gold transition-all" />
          </div>
        ))}
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Adresse e-mail</label>
          <input type="email" value={email} disabled
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-gray-500 text-sm cursor-not-allowed" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">Téléphone</label>
          <input type="tel" value={tel} onChange={(e) => setTel(e.target.value)}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white text-sm
                       focus:outline-none focus:ring-2 focus:ring-kephale-gold/60 focus:border-kephale-gold transition-all" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={handleSave}
          className="px-6 py-2.5 bg-kephale-gold text-black rounded-lg text-sm font-semibold hover:bg-kephale-gold/90 transition-all">
          Sauvegarder
        </button>
        {saved && (
          <span className="flex items-center gap-1.5 text-sm text-green-400">
            <IconCheck className="w-4 h-4" />
            Modifications enregistrées
          </span>
        )}
      </div>
    </div>
  );
}

function SectionAbonnement() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Mon abonnement</h2>
        <p className="text-gray-400 text-sm">Gérez votre plan et vos paiements.</p>
      </div>

      <div className="rounded-xl border border-kephale-violet/50 bg-kephale-violet/10 p-6">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xs font-semibold tracking-widest text-kephale-violet uppercase">Plan actuel</span>
            <h3 className="text-2xl font-bold mt-1">{MOCK_USER.plan}</h3>
            <p className="text-gray-400 text-sm mt-1">{MOCK_USER.prixMensuel}/mois</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-500">Prochain renouvellement</span>
            <p className="text-sm font-medium mt-0.5">{MOCK_USER.prochainRenouvellement}</p>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <Link href="/abonnement"
            className="px-5 py-2 bg-kephale-violet text-white rounded-lg text-sm font-semibold hover:bg-kephale-violet/80 transition-all">
            Changer de plan
          </Link>
          <button className="px-5 py-2 border border-zinc-600 text-gray-300 rounded-lg text-sm hover:border-red-500 hover:text-red-400 transition-all">
            Annuler l&#39;abonnement
          </button>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-4">Historique de paiement</h3>
        <div className="space-y-2">
          {[
            { date: 'Déc 15, 2026', montant: '4 490 XOF', statut: 'Payé' },
            { date: 'Nov 15, 2026', montant: '4 490 XOF', statut: 'Payé' },
            { date: 'Oct 15, 2026', montant: '4 490 XOF', statut: 'Payé' },
          ].map((p) => (
            <div key={p.date} className="flex items-center justify-between p-4 bg-zinc-900 rounded-xl">
              <span className="text-sm text-gray-400">{p.date}</span>
              <span className="text-sm font-medium">{p.montant}</span>
              <span className="text-xs px-2.5 py-1 bg-green-900/50 text-green-400 rounded-full">{p.statut}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionSecurite() {
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd]         = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Sécurité</h2>
        <p className="text-gray-400 text-sm">Protégez votre compte KÉPHALÉ CINÉ.</p>
      </div>

      <div className="max-w-md space-y-4">
        <h3 className="font-semibold">Changer le mot de passe</h3>
        {[
          { id: 'current', label: 'Mot de passe actuel',              value: currentPwd, set: setCurrentPwd },
          { id: 'new',     label: 'Nouveau mot de passe',             value: newPwd,     set: setNewPwd },
          { id: 'confirm', label: 'Confirmer le nouveau mot de passe',value: confirmPwd, set: setConfirmPwd },
        ].map(({ id, label, value, set }) => (
          <div key={id}>
            <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
            <input type="password" value={value} onChange={(e) => set(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white text-sm
                         focus:outline-none focus:ring-2 focus:ring-kephale-gold/60 focus:border-kephale-gold transition-all" />
          </div>
        ))}
        <button className="px-6 py-2.5 bg-kephale-gold text-black rounded-lg text-sm font-semibold hover:bg-kephale-gold/90 transition-all">
          Mettre à jour
        </button>
      </div>

      <div className="border-t border-zinc-800 pt-6">
        <h3 className="font-semibold mb-4">Double authentification</h3>
        <div className="flex items-center justify-between p-4 bg-zinc-900 rounded-xl">
          <div>
            <p className="text-sm font-medium">Authentification par SMS</p>
            <p className="text-xs text-gray-500 mt-0.5">Recevez un code à chaque connexion</p>
          </div>
          <div className="w-11 h-6 rounded-full bg-zinc-700 relative cursor-pointer">
            <div className="absolute left-1 top-1 w-4 h-4 rounded-full bg-gray-400 transition-all" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionNotifications() {
  const [prefs, setPrefs] = useState({
    nouveautes:    true,
    recommendations: true,
    promotions:    false,
    email_recap:   true,
    sms:           false,
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Notifications</h2>
        <p className="text-gray-400 text-sm">Choisissez comment nous vous contactons.</p>
      </div>

      <div className="space-y-3">
        {[
          { id: 'nouveautes',      label: 'Nouveautés & sorties',       desc: 'Nouveaux films et séries ajoutés au catalogue' },
          { id: 'recommendations', label: 'Recommandations',             desc: 'Contenu suggéré selon vos goûts' },
          { id: 'promotions',      label: 'Offres & promotions',         desc: 'Offres spéciales et réductions' },
          { id: 'email_recap',     label: 'Récapitulatif hebdomadaire',  desc: 'Email résumant les nouveautés' },
          { id: 'sms',             label: 'Notifications SMS',           desc: 'Alertes importantes par SMS' },
        ].map(({ id, label, desc }) => (
          <div key={id} className="flex items-center justify-between p-4 bg-zinc-900 rounded-xl">
            <div>
              <p className="text-sm font-medium">{label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
            </div>
            <button
              onClick={() => setPrefs((p) => ({ ...p, [id]: !p[id as keyof typeof p] }))}
              className={`w-11 h-6 rounded-full relative transition-colors ${prefs[id as keyof typeof prefs] ? 'bg-kephale-gold' : 'bg-zinc-700'}`}>
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all
                ${prefs[id as keyof typeof prefs] ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ComptePage() {
  const [sectionActive, setSectionActive] = useState('profil');

  const renderSection = () => {
    switch (sectionActive) {
      case 'profil':        return <SectionProfil />;
      case 'abonnement':    return <SectionAbonnement />;
      case 'securite':      return <SectionSecurite />;
      case 'notifications': return <SectionNotifications />;
      default:
        return (
          <div className="text-center py-20 text-gray-500">
            <svg className="w-12 h-12 mx-auto mb-4 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
            </svg>
            <p>Section en cours de développement</p>
          </div>
        );
    }
  };

  return (
    <main className="min-h-screen bg-kephale-black">
      <Navbar />

      <div className="pt-28 pb-16 container-viewer">
        <h1 className="text-3xl font-bold mb-8">Mon compte</h1>

        <div className="flex flex-col md:flex-row gap-8">
          <aside className="md:w-64 flex-shrink-0">
            <nav className="space-y-1">
              {SECTIONS.map(({ id, label, Icon }) => (
                <button key={id} onClick={() => setSectionActive(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                    ${sectionActive === id
                      ? 'bg-kephale-gold/10 text-kephale-gold border border-kephale-gold/30'
                      : 'text-gray-400 hover:bg-zinc-900 hover:text-white'}`}>
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {label}
                </button>
              ))}

              <div className="pt-4 border-t border-zinc-800 mt-4">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/20 transition-all">
                  <IconLogout className="w-5 h-5 flex-shrink-0" />
                  Se déconnecter
                </button>
              </div>
            </nav>
          </aside>

          <div className="flex-1 min-w-0 bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6 md:p-8">
            {renderSection()}
          </div>
        </div>
      </div>
    </main>
  );
}
