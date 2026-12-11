'use client';

import { Navbar } from '@/components/navigation/navbar';
import { ContentRow } from '@/components/content/content-row';
import { FespacoHero } from '@/components/espaces/fespaco-hero';
import Link from 'next/link';
import { useState } from 'react';
import type { Content } from '@/components/content/content-row';
import {
  IconTrophy, IconMedalSilver, IconMedalBronze, IconAward,
  IconClapperboard, IconGlobe, IconHeart, IconCalendar, IconMapPin,
} from '@/components/ui/icons';

// ——— Données FESPACO ———

const PALMARES: {
  edition: string; annee: number; film: string; pays: string; realisateur: string; gradient: [string, string];
}[] = [
  { edition: '28e', annee: 2023, film: "L'Envol", pays: 'Cameroun / France', realisateur: 'Cyrille Masso', gradient: ['#C1440E', '#FFB300'] },
  { edition: '27e', annee: 2021, film: 'Lingui, les Liens Sacrés', pays: 'Tchad', realisateur: 'Mahamat-Saleh Haroun', gradient: ['#6B8E23', '#FFB300'] },
  { edition: '26e', annee: 2019, film: 'La Femme du Fossoyeur', pays: 'Somalie / Danemark', realisateur: 'Khadar Ayderus Ahmed', gradient: ['#009A44', '#FFB300'] },
  { edition: '25e', annee: 2017, film: 'Félicité', pays: 'RDC / France', realisateur: 'Alain Gomis', gradient: ['#671E84', '#FFB300'] },
  { edition: '24e', annee: 2015, film: 'Fièvres', pays: 'Maroc', realisateur: 'Hicham Lasri', gradient: ['#C1440E', '#8B4513'] },
  { edition: '23e', annee: 2013, film: 'The Narrow Frame of Midnight', pays: 'Iran / Algérie', realisateur: 'Tala Hadid', gradient: ['#1a4a1a', '#FFB300'] },
  { edition: '22e', annee: 2011, film: 'Pégase', pays: 'Maroc', realisateur: 'Mohamed Mouftakir', gradient: ['#2a1200', '#FFB300'] },
  { edition: '21e', annee: 2009, film: 'Teza', pays: 'Éthiopie', realisateur: 'Haile Gerima', gradient: ['#009A44', '#E5A800'] },
];

const filmsPresentes: Content[] = [
  { id: 'fes-0', title: 'Lingui', imageUrl: '', type: 'film', rating: 4.6, year: 2021, duration: 87, genres: ['Drame'] },
  { id: 'fes-1', title: 'Atlantique', imageUrl: '', type: 'film', rating: 4.8, year: 2019, duration: 104, genres: ['Drame', 'Romance'] },
  { id: 'fes-2', title: 'Teza', imageUrl: '', type: 'film', rating: 4.8, year: 2008, duration: 140, genres: ['Drame'] },
  { id: 'fes-3', title: 'Félicité', imageUrl: '', type: 'film', rating: 4.4, year: 2017, duration: 123, genres: ['Drame', 'Musical'] },
  { id: 'fes-4', title: 'Tilaï', imageUrl: '', type: 'film', rating: 4.9, year: 1990, duration: 81, genres: ['Drame'] },
  { id: 'fes-5', title: 'Yeelen', imageUrl: '', type: 'film', rating: 4.9, year: 1987, duration: 105, genres: ['Drame', 'Mystique'] },
  { id: 'fes-6', title: 'Moolaadé', imageUrl: '', type: 'film', rating: 4.9, year: 2004, duration: 124, genres: ['Drame'] },
  { id: 'fes-7', title: 'Timbuktu', imageUrl: '', type: 'film', rating: 4.8, year: 2014, duration: 97, genres: ['Drame'] },
  { id: 'fes-8', title: 'Beats of the Antonov', imageUrl: '', type: 'film', rating: 4.2, year: 2014, duration: 89, genres: ['Documentaire'] },
];

const courtMetrages: Content[] = [
  { id: 'fes-cm-0', title: 'Pumzi', imageUrl: '', type: 'film', rating: 4.5, year: 2009, duration: 21, genres: ['Sci-Fi'] },
  { id: 'fes-cm-1', title: 'The Last Supper', imageUrl: '', type: 'film', rating: 4.3, year: 2018, duration: 15, genres: ['Drame'] },
  { id: 'fes-cm-2', title: 'Wulu', imageUrl: '', type: 'film', rating: 4.4, year: 2016, duration: 20, genres: ['Action'] },
  { id: 'fes-cm-3', title: 'Keteke', imageUrl: '', type: 'film', rating: 4.6, year: 2017, duration: 72, genres: ['Comédie'] },
  { id: 'fes-cm-4', title: 'Duga', imageUrl: '', type: 'film', rating: 4.2, year: 2020, duration: 18, genres: ['Drame'] },
  { id: 'fes-cm-5', title: 'Voix de Braise', imageUrl: '', type: 'film', rating: 4.5, year: 2019, duration: 24, genres: ['Documentaire'] },
];

const diaspore: Content[] = [
  { id: 'fes-dia-0', title: 'Moonlight', imageUrl: '', type: 'film', rating: 4.8, year: 2016, duration: 111, genres: ['Drame'] },
  { id: 'fes-dia-1', title: 'Beasts of No Nation', imageUrl: '', type: 'film', rating: 4.5, year: 2015, duration: 137, genres: ['Guerre', 'Drame'] },
  { id: 'fes-dia-2', title: 'Queen of Katwe', imageUrl: '', type: 'film', rating: 4.4, year: 2016, duration: 124, genres: ['Drame', 'Famille'] },
  { id: 'fes-dia-3', title: '12 Years a Slave', imageUrl: '', type: 'film', rating: 4.7, year: 2013, duration: 134, genres: ['Historique', 'Drame'] },
  { id: 'fes-dia-4', title: 'Black Panther', imageUrl: '', type: 'film', rating: 4.5, year: 2018, duration: 134, genres: ['Action', 'Sci-Fi'] },
  { id: 'fes-dia-5', title: 'The Woman King', imageUrl: '', type: 'film', rating: 4.4, year: 2022, duration: 135, genres: ['Historique', 'Action'] },
];

// ——— Agenda 2025 ———
const AGENDA_2025 = [
  { date: '28 Fév — 7 Mar 2025', label: '29e édition FESPACO', lieu: 'Ouagadougou, Burkina Faso', desc: 'La plus grande célébration du cinéma africain revient en 2025 avec sa 29e édition.', statut: 'À venir', couleur: '#FFB300' },
  { date: 'Jan 2025', label: 'Dépôt des candidatures', lieu: 'En ligne / Comité de sélection', desc: 'Les réalisateurs africains et de la diaspora soumettent leurs œuvres pour sélection.', statut: 'Ouvert', couleur: '#6B8E23' },
  { date: '15 Jan 2025', label: 'Résultats de sélection officielle', lieu: 'Annonce officielle', desc: 'Publication de la sélection officielle et des films en compétition.', statut: 'Prévu', couleur: '#C1440E' },
  { date: 'Fév 2025', label: 'Rétrospective Thomas Sankara', lieu: 'Cinémathèque de Ouagadougou', desc: 'Hommage spécial au "Président du peuple" et à son rapport au cinéma africain.', statut: 'Prévu', couleur: '#8B4513' },
];

// ——— Sections de la page ———
const SECTIONS_TABS = ['Palmarès', 'Films présentés', 'Court-métrages', 'Diaspora', 'Agenda 2025'] as const;
type SectionTab = typeof SECTIONS_TABS[number];

export default function FespacoPage() {
  const [tabActive, setTabActive] = useState<SectionTab>('Palmarès');

  return (
    <main className="min-h-screen bg-kephale-black">
      <Navbar />

      {/* Hero FESPACO */}
      <FespacoHero />

      {/* Navigation par onglets */}
      <div className="sticky top-16 md:top-20 z-30 bg-kephale-black/95 backdrop-blur border-b border-white/5">
        <div className="container-viewer">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide py-2">
            {SECTIONS_TABS.map((tab) => (
              <button key={tab} onClick={() => setTabActive(tab)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${tabActive === tab
                    ? 'text-black'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                style={tabActive === tab ? { background: 'linear-gradient(135deg, #FFB300, #E5A800)' } : {}}>
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenu par onglet */}
      <div className="py-10">

        {/* PALMARÈS */}
        {tabActive === 'Palmarès' && (
          <section id="palmares" className="container-viewer">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,179,0,0.15)', border: '1px solid rgba(255,179,0,0.3)' }}>
                <IconTrophy className="w-5 h-5 text-fespaco-or" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Étalon de Yennenga</h2>
                <p className="text-sm text-gray-400">Grand Prix du FESPACO — le plus prestigieux du cinéma africain</p>
              </div>
            </div>

            <div className="space-y-4">
              {PALMARES.map((p, i) => (
                <Link key={p.annee} href={`/espaces/fespaco/edition/${p.annee}`}
                  className="group flex gap-5 p-5 rounded-2xl border border-white/5 bg-zinc-900/30 hover:border-fespaco-or/40 hover:bg-zinc-900/60 transition-all">
                  {/* Numéro */}
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center font-black text-lg"
                    style={{ background: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})`, color: '#000' }}>
                    {p.annee.toString().slice(2)}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-xs font-semibold text-fespaco-or">{p.edition} édition · {p.annee}</span>
                        </div>
                        <h3 className="font-bold text-white group-hover:text-fespaco-or transition-colors text-lg">{p.film}</h3>
                        <p className="text-sm text-gray-400 mt-0.5">{p.realisateur} · <span className="text-gray-500">{p.pays}</span></p>
                      </div>
                      <div className="flex-shrink-0">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium"
                          style={{ borderColor: p.gradient[1] + '40', color: p.gradient[1] }}>
                          <IconTrophy className="w-3 h-3" />
                          Étalon d&#39;Or
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Sous-catégories de prix */}
            <div className="mt-10">
              <h3 className="text-lg font-bold mb-5 text-gray-200">Autres distinctions FESPACO</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { prix: "Étalon d'Argent",   desc: 'Deuxième Grand Prix — Long métrage de fiction',                                     Icon: IconMedalSilver },
                  { prix: "Étalon de Bronze",   desc: 'Troisième Grand Prix — Long métrage de fiction',                                    Icon: IconMedalBronze },
                  { prix: 'Prix Oumarou Ganda', desc: 'Meilleur premier film africain',                                                     Icon: IconAward },
                  { prix: 'Prix du Court-Métrage', desc: 'Meilleure œuvre de court ou moyen métrage',                                      Icon: IconClapperboard },
                  { prix: 'Prix UEMOA',          desc: "Meilleur film des pays de l'Union Économique Monétaire Ouest-Africaine",            Icon: IconGlobe },
                  { prix: 'Prix du Public',      desc: 'Film le plus apprécié par le public de Ouagadougou',                               Icon: IconHeart },
                ].map(({ prix, desc, Icon }) => (
                  <div key={prix} className="flex gap-3 p-4 rounded-xl bg-zinc-900/40 border border-white/5">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(255,179,0,0.1)', border: '1px solid rgba(255,179,0,0.2)' }}>
                      <Icon className="w-4 h-4 text-fespaco-or" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-fespaco-or">{prix}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FILMS PRÉSENTÉS */}
        {tabActive === 'Films présentés' && (
          <div className="space-y-2">
            <ContentRow title="Sélection officielle — Longs métrages" contents={filmsPresentes} priority />
          </div>
        )}

        {/* COURT-MÉTRAGES */}
        {tabActive === 'Court-métrages' && (
          <div className="space-y-2">
            <div className="container-viewer mb-4">
              <p className="text-gray-400 text-sm">
                Le FESPACO célèbre le court-métrage comme format fondateur du cinéma africain.
                Ces œuvres marquent souvent le début des grandes carrières.
              </p>
            </div>
            <ContentRow title="Court et moyen métrages en compétition" contents={courtMetrages} />
          </div>
        )}

        {/* DIASPORA */}
        {tabActive === 'Diaspora' && (
          <div className="space-y-6">
            <div className="container-viewer">
              <div className="p-5 rounded-2xl border border-fespaco-or/20 bg-fespaco-or/5 mb-8">
                <h3 className="font-bold text-fespaco-or mb-2">Section Diaspora africaine</h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Depuis 2001, le FESPACO intègre une section dédiée aux cinéastes de la diaspora africaine.
                  Ces films portent les voix des Africains à travers le monde et interrogent l&#39;identité, l&#39;exil et la mémoire.
                </p>
              </div>
            </div>
            <ContentRow title="Films de la diaspora africaine" contents={diaspore} />
          </div>
        )}

        {/* AGENDA 2025 */}
        {tabActive === 'Agenda 2025' && (
          <section id="agenda" className="container-viewer">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,179,0,0.15)', border: '1px solid rgba(255,179,0,0.3)' }}>
                <IconCalendar className="w-5 h-5 text-fespaco-or" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">FESPACO 2025 — 29e édition</h2>
                <p className="text-sm text-gray-400">Ouagadougou, Burkina Faso · 28 Février — 7 Mars 2025</p>
              </div>
            </div>

            {/* Compte à rebours */}
            <div className="rounded-2xl p-6 mb-8 relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #1a0d00, #2d1a00)' }}>
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'repeating-linear-gradient(60deg, #FFB300 0px, #FFB300 1px, transparent 1px, transparent 20px)' }} />
              <div className="relative">
                <p className="text-xs font-bold tracking-widest text-fespaco-or uppercase mb-3">Prochain FESPACO</p>
                <div className="flex flex-wrap gap-4">
                  {[
                    { val: '79', label: 'Jours' },
                    { val: '14', label: 'Heures' },
                    { val: '32', label: 'Minutes' },
                  ].map(({ val, label }) => (
                    <div key={label} className="text-center">
                      <div className="text-4xl font-black text-white">{val}</div>
                      <div className="text-xs text-gray-400">{label}</div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-300 mt-4">
                  28 Février — 7 Mars 2025 · Ouagadougou, Burkina Faso
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              {AGENDA_2025.map((item, i) => (
                <div key={i} className="flex gap-5">
                  {/* Ligne timeline */}
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full border-2 flex-shrink-0"
                      style={{ borderColor: item.couleur, background: item.couleur + '20' }} />
                    {i < AGENDA_2025.length - 1 && (
                      <div className="w-0.5 flex-1 mt-1" style={{ background: `${item.couleur}30` }} />
                    )}
                  </div>

                  <div className="pb-6 flex-1">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <p className="text-xs font-semibold mb-0.5" style={{ color: item.couleur }}>{item.date}</p>
                        <h3 className="font-bold text-white">{item.label}</h3>
                        <p className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                          <IconMapPin className="w-3 h-3 flex-shrink-0" />
                          {item.lieu}
                        </p>
                        <p className="text-sm text-gray-300 mt-2 leading-relaxed">{item.desc}</p>
                      </div>
                      <span className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold"
                        style={{ background: item.couleur + '20', color: item.couleur, border: `1px solid ${item.couleur}40` }}>
                        {item.statut}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lien vers AES */}
      <section className="container-viewer pb-20">
        <div className="rounded-2xl overflow-hidden relative p-8 md:p-12"
          style={{ background: 'linear-gradient(135deg, #0a1a0a 0%, #0d2a0a 50%, #101010 100%)' }}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'repeating-linear-gradient(45deg, #14B814 0px, #14B814 1px, transparent 1px, transparent 20px)' }} />
          <div className="relative">
            <div className="text-xs font-bold tracking-widest text-aes-green uppercase mb-3">Lié à l&#39;espace FESPACO</div>
            <h2 className="text-2xl md:text-3xl font-black mb-3">Espace AES — Mali, Burkina, Niger</h2>
            <p className="text-gray-300 max-w-xl mb-6 text-sm leading-relaxed">
              Le FESPACO est né au Burkina Faso, pays membre de l&#39;AES.
              Découvrez l&#39;espace dédié au cinéma des trois nations de l&#39;Alliance des États du Sahel.
            </p>
            <Link href="/espaces/aes"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-black"
              style={{ background: 'linear-gradient(135deg, #FCD116, #E5A800)' }}>
              Accéder à l&#39;espace AES →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
