import { Navbar } from '@/components/navigation/navbar';
import { ContentRow } from '@/components/content/content-row';
import { AesHero } from '@/components/espaces/aes-hero';
import Link from 'next/link';
import type { Content } from '@/components/content/content-row';
import {
  IconTrophy, IconColumns, IconBook, IconMusicalNote,
  IconTree, IconShield, IconClapperboard,
} from '@/components/ui/icons';

export const metadata = {
  title: 'Espace AES — Alliance des États du Sahel | KÉPHALÉ CINÉ',
  description: 'Le cinéma du Mali, du Burkina Faso et du Niger. Découvrez les œuvres des cinéastes de l\'Alliance des États du Sahel.',
};

// ——— Données mock AES ———

const filmsMALI: Content[] = [
  { id: 'aes-ml-0', title: 'Yeelen', imageUrl: '', type: 'film', rating: 4.9, year: 1987, duration: 105, genres: ['Drame', 'Mystique'] },
  { id: 'aes-ml-1', title: 'Bamako', imageUrl: '', type: 'film', rating: 4.7, year: 2006, duration: 115, genres: ['Drame', 'Politique'] },
  { id: 'aes-ml-2', title: 'Faro, Reine des Eaux', imageUrl: '', type: 'film', rating: 4.3, year: 2007, duration: 90, genres: ['Drame', 'Folklore'] },
  { id: 'aes-ml-3', title: 'Timbuktu', imageUrl: '', type: 'film', rating: 4.8, year: 2014, duration: 97, genres: ['Drame', 'Guerre'] },
  { id: 'aes-ml-4', title: 'La Genèse', imageUrl: '', type: 'film', rating: 4.5, year: 1999, duration: 102, genres: ['Drame', 'Épique'] },
  { id: 'aes-ml-5', title: 'Kabala', imageUrl: '', type: 'film', rating: 4.4, year: 2002, duration: 95, genres: ['Thriller'] },
  { id: 'aes-ml-6', title: 'Falato', imageUrl: '', type: 'film', rating: 4.2, year: 2012, duration: 88, genres: ['Comédie', 'Drame'] },
  { id: 'aes-ml-7', title: 'Sia, le Rêve du Python', imageUrl: '', type: 'film', rating: 4.6, year: 2001, duration: 94, genres: ['Drame', 'Folklore'] },
];

const filmsBURKINA: Content[] = [
  { id: 'aes-bf-0', title: 'Tilaï', imageUrl: '', type: 'film', rating: 4.9, year: 1990, duration: 81, genres: ['Drame'] },
  { id: 'aes-bf-1', title: 'Yaaba', imageUrl: '', type: 'film', rating: 4.8, year: 1989, duration: 90, genres: ['Drame'] },
  { id: 'aes-bf-2', title: 'Buud Yam', imageUrl: '', type: 'film', rating: 4.7, year: 1997, duration: 97, genres: ['Drame', 'Épique'] },
  { id: 'aes-bf-3', title: 'Sango Malo', imageUrl: '', type: 'film', rating: 4.5, year: 1991, duration: 95, genres: ['Drame', 'Social'] },
  { id: 'aes-bf-4', title: 'Dunia', imageUrl: '', type: 'film', rating: 4.4, year: 2001, duration: 88, genres: ['Romance'] },
  { id: 'aes-bf-5', title: 'Tasuma', imageUrl: '', type: 'film', rating: 4.6, year: 2003, duration: 91, genres: ['Drame', 'Guerre'] },
  { id: 'aes-bf-6', title: 'Desrances', imageUrl: '', type: 'film', rating: 4.3, year: 2018, duration: 101, genres: ['Drame'] },
  { id: 'aes-bf-7', title: 'L\'Oeil du Cyclone', imageUrl: '', type: 'film', rating: 4.5, year: 2015, duration: 99, genres: ['Thriller', 'Politique'] },
];

const filmsNIGER: Content[] = [
  { id: 'aes-ne-0', title: 'Wazzou Polygame', imageUrl: '', type: 'film', rating: 4.5, year: 1970, duration: 48, genres: ['Comédie', 'Social'] },
  { id: 'aes-ne-1', title: 'Mossanega', imageUrl: '', type: 'film', rating: 4.3, year: 1976, duration: 55, genres: ['Drame'] },
  { id: 'aes-ne-2', title: 'Toula', imageUrl: '', type: 'film', rating: 4.4, year: 1973, duration: 90, genres: ['Drame'] },
  { id: 'aes-ne-3', title: 'Deela', imageUrl: '', type: 'film', rating: 4.2, year: 1979, duration: 62, genres: ['Social'] },
  { id: 'aes-ne-4', title: 'Tabital Pulaaku', imageUrl: '', type: 'film', rating: 4.6, year: 2018, duration: 85, genres: ['Documentaire', 'Identité'] },
  { id: 'aes-ne-5', title: 'Zin\'naariyâ!', imageUrl: '', type: 'film', rating: 4.7, year: 2017, duration: 90, genres: ['Romance', 'Comédie'] },
  { id: 'aes-ne-6', title: 'Peuls en Résistance', imageUrl: '', type: 'film', rating: 4.5, year: 2020, duration: 75, genres: ['Documentaire'] },
  { id: 'aes-ne-7', title: 'L\'Arbre sans Fruit', imageUrl: '', type: 'film', rating: 4.3, year: 2016, duration: 93, genres: ['Drame'] },
];

const docsSahel: Content[] = [
  { id: 'aes-doc-0', title: 'Beats of the Antonov', imageUrl: '', type: 'film', rating: 4.2, year: 2014, duration: 89, genres: ['Documentaire', 'Musique'] },
  { id: 'aes-doc-1', title: 'Mali Blues', imageUrl: '', type: 'film', rating: 4.5, year: 2016, duration: 93, genres: ['Documentaire', 'Musique'] },
  { id: 'aes-doc-2', title: 'De Bamako à Tombouctou', imageUrl: '', type: 'film', rating: 4.4, year: 2019, duration: 82, genres: ['Documentaire'] },
  { id: 'aes-doc-3', title: 'Sahel la Marche des Femmes', imageUrl: '', type: 'film', rating: 4.6, year: 2021, duration: 71, genres: ['Documentaire', 'Société'] },
  { id: 'aes-doc-4', title: 'Sahara Voices', imageUrl: '', type: 'film', rating: 4.3, year: 2022, duration: 78, genres: ['Documentaire'] },
  { id: 'aes-doc-5', title: 'Dieu et Mon Droit', imageUrl: '', type: 'film', rating: 4.5, year: 2020, duration: 86, genres: ['Documentaire', 'Politique'] },
];

const seriesSahel: Content[] = [
  { id: 'aes-se-0', title: 'Bamako Blues', imageUrl: '', type: 'serie', rating: 4.7, year: 2022, genres: ['Drame', 'Musical'] },
  { id: 'aes-se-1', title: 'Les Gardiens du Sahel', imageUrl: '', type: 'serie', rating: 4.5, year: 2023, genres: ['Action', 'Thriller'] },
  { id: 'aes-se-2', title: 'Ouaga la Nuit', imageUrl: '', type: 'serie', rating: 4.4, year: 2022, genres: ['Crime', 'Drame'] },
  { id: 'aes-se-3', title: 'Les Filles du Fleuve', imageUrl: '', type: 'serie', rating: 4.6, year: 2023, genres: ['Drame', 'Romance'] },
  { id: 'aes-se-4', title: 'Niamey Stories', imageUrl: '', type: 'serie', rating: 4.3, year: 2021, genres: ['Comédie', 'Drame'] },
  { id: 'aes-se-5', title: 'Empire de Sable', imageUrl: '', type: 'serie', rating: 4.8, year: 2023, genres: ['Historique', 'Épique'] },
];

// ——— Cinéastes marquants ———
const CINEASTES = [
  { nom: 'Souleymane Cissé', pays: 'Mali', oeuvre: 'Yeelen (1987)', prix: 'Prix du Jury — Cannes', gradient: ['#14B814', '#FCD116'] },
  { nom: 'Idrissa Ouedraogo', pays: 'Burkina Faso', oeuvre: 'Tilaï (1990)', prix: 'Grand Prix du Jury — Cannes', gradient: ['#EF2B2D', '#009A44'] },
  { nom: 'Gaston Kaboré', pays: 'Burkina Faso', oeuvre: 'Buud Yam (1997)', prix: 'Étalon d\'Or FESPACO', gradient: ['#009A44', '#FCD116'] },
  { nom: 'Abderrahmane Sissako', pays: 'Mali / Mauritanie', oeuvre: 'Timbuktu (2014)', prix: 'César du Meilleur Film', gradient: ['#FCD116', '#CE1126'] },
  { nom: 'Djingarey Maïga', pays: 'Niger', oeuvre: 'Wazzou Polygame (1970)', prix: 'Pionnier du cinéma nigérien', gradient: ['#E05206', '#009A44'] },
  { nom: 'Apolline Traoré', pays: 'Burkina Faso', oeuvre: 'Desrances (2018)', prix: 'Prix spécial FESPACO', gradient: ['#EF2B2D', '#8B2BAD'] },
];

// ——— Patrimoine culturel ———
const PATRIMOINE = [
  { Icon: IconColumns,     titre: 'Empire du Mali',              desc: "Fondé au XIIIe siècle par Soundiata Keïta, l'Empire du Mali est l'une des plus grandes civilisations médiévales africaines. Son cinéma en porte l'héritage épique." },
  { Icon: IconBook,        titre: 'Tombouctou & les manuscrits', desc: "Carrefour du savoir islamique, Tombouctou conserve des milliers de manuscrits. Les films maliens intègrent souvent cette mémoire écrite dans leurs récits." },
  { Icon: IconMusicalNote, titre: 'Musiques du Sahel',           desc: "Kora, balafon, tam-tam — les musiques sahéliennes sont au cœur des bandes originales et des documentaires de l'espace AES." },
  { Icon: IconClapperboard,titre: 'FESPACO & Ouagadougou',       desc: "Le Burkina Faso est la capitale mondiale du cinéma africain. Le FESPACO, biennal depuis 1969, est le plus grand festival de cinéma du continent." },
  { Icon: IconTree,        titre: 'Routes caravanières',         desc: "Les routes trans-sahariennes, véritables autoroutes de la civilisation, nourrissent les récits d'épopées et d'échanges culturels dans le cinéma de la région." },
  { Icon: IconShield,      titre: 'Résistances contemporaines',  desc: "Le cinéma de l'AES documente aussi les luttes contemporaines pour la souveraineté, l'identité et la dignité des peuples du Sahel." },
];

export default function AesPage() {
  return (
    <main className="min-h-screen bg-kephale-black">
      <Navbar />

      {/* Hero AES avec drapeaux */}
      <AesHero />

      {/* Films par pays */}
      <div id="films" className="py-10 space-y-2">

        {/* Section Mali */}
        <div className="container-viewer mb-2">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-5 rounded overflow-hidden">
              <div className="w-4" style={{ background: '#14B814' }} />
              <div className="w-4" style={{ background: '#FCD116' }} />
              <div className="w-4" style={{ background: '#CE1126' }} />
            </div>
            <h2 className="text-xl font-bold text-white">Cinéma malien</h2>
            <span className="text-xs text-gray-500 ml-auto">48 œuvres</span>
          </div>
          <p className="text-sm text-gray-400 mb-4">De Souleymane Cissé à Abderrahmane Sissako — l&#39;épopée et le mystère</p>
        </div>
        <ContentRow title="" contents={filmsMALI} priority />

        {/* Section Burkina Faso */}
        <div className="container-viewer mb-2">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-5 rounded overflow-hidden">
              <div className="w-4" style={{ background: '#EF2B2D' }} />
              <div className="w-4" style={{ background: '#009A44' }} />
              <div className="w-4" style={{ background: '#FCD116' }} />
            </div>
            <h2 className="text-xl font-bold text-white">Cinéma burkinabè</h2>
            <span className="text-xs text-gray-500 ml-auto">62 œuvres</span>
          </div>
          <p className="text-sm text-gray-400 mb-4">Idrissa Ouedraogo, Gaston Kaboré — la capitale du cinéma africain</p>
        </div>
        <ContentRow title="" contents={filmsBURKINA} />

        {/* Section Niger */}
        <div className="container-viewer mb-2">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-5 rounded overflow-hidden">
              <div className="w-4" style={{ background: '#E05206' }} />
              <div className="w-4" style={{ background: '#FFFFFF' }} />
              <div className="w-4" style={{ background: '#009A44' }} />
            </div>
            <h2 className="text-xl font-bold text-white">Cinéma nigérien</h2>
            <span className="text-xs text-gray-500 ml-auto">31 œuvres</span>
          </div>
          <p className="text-sm text-gray-400 mb-4">Les pionniers et la nouvelle vague — identité peule et touarègue</p>
        </div>
        <ContentRow title="" contents={filmsNIGER} />

        <ContentRow title="Documentaires — Sahel : politique, identité, résistance" contents={docsSahel} />
        <ContentRow title="Séries sahéliennes" contents={seriesSahel} />
      </div>

      {/* Cinéastes marquants */}
      <section id="cineastes" className="container-viewer py-16">
        <div className="flex items-center gap-3 mb-8">
          <h2 className="text-2xl font-bold">Cinéastes de l&#39;AES</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-aes-gold/40 to-transparent ml-4" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CINEASTES.map((c) => (
            <div key={c.nom} className="group flex gap-4 p-5 rounded-2xl border border-white/5 bg-zinc-900/50 hover:border-aes-gold/30 hover:bg-zinc-900 transition-all cursor-pointer">
              {/* Avatar initial */}
              <div className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center text-xl font-black text-white"
                style={{ background: `linear-gradient(135deg, ${c.gradient[0]}, ${c.gradient[1]})` }}>
                {c.nom.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-white group-hover:text-aes-gold transition-colors line-clamp-1">{c.nom}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{c.pays}</p>
                <p className="text-xs text-gray-300 mt-1 italic line-clamp-1">{c.oeuvre}</p>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <IconTrophy className="w-3 h-3 text-aes-gold/80 flex-shrink-0" />
                  <p className="text-[11px] text-aes-gold/80 line-clamp-1">{c.prix}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Patrimoine culturel */}
      <section className="container-viewer py-10 pb-20">
        <h2 className="text-2xl font-bold mb-8">Patrimoine & contexte culturel</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PATRIMOINE.map(({ Icon, titre, desc }) => (
            <div key={titre} className="p-5 rounded-2xl border border-white/5 bg-zinc-900/30 hover:bg-zinc-900/60 transition-all">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(252,209,22,0.1)', border: '1px solid rgba(252,209,22,0.2)' }}>
                <Icon className="w-5 h-5 text-aes-gold" />
              </div>
              <h3 className="font-bold text-white mb-2">{titre}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lien vers FESPACO */}
      <section className="container-viewer pb-20">
        <div className="rounded-2xl overflow-hidden relative p-8 md:p-12"
          style={{ background: 'linear-gradient(135deg, #2d1200 0%, #5c2e00 40%, #8B4513 100%)' }}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'repeating-linear-gradient(45deg, #FFB300 0px, #FFB300 1px, transparent 1px, transparent 20px)' }} />
          <div className="relative">
            <div className="text-xs font-bold tracking-widest text-fespaco-or uppercase mb-3">Lié à l&#39;espace AES</div>
            <h2 className="text-2xl md:text-3xl font-black mb-3">FESPACO — Festival Panafricain</h2>
            <p className="text-gray-300 max-w-xl mb-6 text-sm leading-relaxed">
              Basé à Ouagadougou (Burkina Faso), le FESPACO est le plus grand festival de cinéma africain.
              Découvrez son espace dédié avec le palmarès, les éditions et les films primés.
            </p>
            <Link href="/espaces/fespaco"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-black"
              style={{ background: 'linear-gradient(135deg, #FFB300, #E5A800)' }}>
              Accéder à l&#39;espace FESPACO →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
