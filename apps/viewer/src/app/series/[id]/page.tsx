import { Navbar } from '@/components/navigation/navbar';
import Link from 'next/link';

export function generateMetadata() {
  return { title: `Série — KÉPHALÉ CINÉ` };
}

// Données mock pour une série
const MOCK_SERIE = {
  id: 's1',
  title: 'Dakar 2050',
  tagline: 'Le futur de l\'Afrique se joue maintenant',
  synopsis: 'Dans un Dakar futuriste de 2050, Fatou, ingénieure en intelligence artificielle, découvre un complot qui menace l\'indépendance technologique de tout le continent africain. Entre intrigues politiques, amours impossibles et révélations sur ses origines, elle devra choisir entre sa sécurité et l\'avenir de son peuple.',
  genres: ['Sci-Fi', 'Thriller', 'Drame'],
  pays: 'Sénégal',
  langue: 'Wolof / Français',
  note: 4.8,
  votes: 12840,
  annee: 2023,
  saisons: 2,
  episodes: 16,
  realisateur: 'Moussa Touré',
  createur: 'Mariama Diallo',
  acteurs: ['Rokhaya Ndiaye', 'Omar Sy Jr.', 'Adjoa Andoh', 'Isaach de Bankolé'],
  saisons_data: [
    {
      num: 1,
      titre: 'L\'Éveil',
      episodes: [
        { num: 1, titre: 'Origine', duree: 52, synopsis: 'Fatou découvre une anomalie dans les algorithmes de la ville.' },
        { num: 2, titre: 'Le Signal', duree: 48, synopsis: 'Un message crypté change tout.' },
        { num: 3, titre: 'Connexions', duree: 55, synopsis: 'Les premières alliances se forment.' },
        { num: 4, titre: 'La Vérité', duree: 51, synopsis: 'Les origines du complot sont révélées.' },
        { num: 5, titre: 'Rupture', duree: 49, synopsis: 'Fatou doit choisir son camp.' },
        { num: 6, titre: 'Convergence', duree: 58, synopsis: 'Tout bascule lors du Sommet Continental.' },
        { num: 7, titre: 'Résistance', duree: 53, synopsis: 'La contre-offensive commence.' },
        { num: 8, titre: 'Éveil', duree: 62, synopsis: 'Finale de saison : un sacrifice inattendu.' },
      ],
    },
    {
      num: 2,
      titre: 'La Révolution',
      episodes: [
        { num: 1, titre: 'Après', duree: 54, synopsis: 'Six mois après les événements de la saison 1.' },
        { num: 2, titre: 'Nouvelles Alliances', duree: 50, synopsis: 'De nouveaux acteurs entrent en jeu.' },
        { num: 3, titre: 'Le Prix', duree: 56, synopsis: 'Le coût humain de la résistance.' },
        { num: 4, titre: 'Infiltration', duree: 48, synopsis: 'Mission au coeur du système.' },
        { num: 5, titre: 'Révélations', duree: 60, synopsis: 'Identités masquées dévoilées.' },
        { num: 6, titre: 'Le Choix', duree: 55, synopsis: 'Une décision qui change tout.' },
        { num: 7, titre: 'Confrontation', duree: 57, synopsis: 'L\'affrontement final approche.' },
        { num: 8, titre: 'Demain', duree: 70, synopsis: 'Finale de série : l\'avenir de l\'Afrique.' },
      ],
    },
  ],
};

function EpisodeCard({ ep, serieId, saisonNum }: {
  ep: typeof MOCK_SERIE.saisons_data[0]['episodes'][0];
  serieId: string;
  saisonNum: number;
}) {
  return (
    <div className="flex gap-4 p-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 transition-colors group cursor-pointer">
      {/* Thumbnail épisode */}
      <div className="flex-shrink-0 w-32 h-20 rounded-lg overflow-hidden relative"
        style={{ background: 'linear-gradient(135deg, #1a0a2e, #671E84)' }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-black text-white/30">{ep.num}</span>
        </div>
        {/* Bouton play */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
            <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-semibold text-sm text-white group-hover:text-kephale-gold transition-colors">
            {ep.num}. {ep.titre}
          </h4>
          <span className="text-xs text-gray-500 flex-shrink-0">{ep.duree} min</span>
        </div>
        <p className="text-xs text-gray-400 mt-1 line-clamp-2">{ep.synopsis}</p>
      </div>
    </div>
  );
}

export default async function SerieDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const serie = MOCK_SERIE;
  const [couleur1, couleur2] = ['#1a0a2e', '#671E84'];

  return (
    <main className="min-h-screen bg-kephale-black">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-16 pb-10 overflow-hidden">
        <div className="absolute inset-0"
          style={{ background: `linear-gradient(135deg, ${couleur1} 0%, ${couleur2} 60%, #101010 100%)` }}>
          {/* Motifs cercles */}
          {[...Array(5)].map((_, i) => (
            <div key={i} className="absolute rounded-full border border-white/5"
              style={{ width: 150 + i * 100, height: 150 + i * 100, top: '10%', left: `${5 + i * 8}%`, transform: 'translateY(-20%)' }} />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-kephale-black" />

        <div className="relative container-viewer pt-14 flex flex-col md:flex-row gap-8 items-start">
          {/* Poster */}
          <div className="flex-shrink-0 w-48 md:w-56 rounded-2xl overflow-hidden shadow-2xl"
            style={{ aspectRatio: '2/3', background: `linear-gradient(160deg, ${couleur2}, ${couleur1})` }}>
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-full rounded-full border border-white/20"
                  style={{ height: 2, opacity: 0.6 - i * 0.15 }} />
              ))}
              <span className="text-xs text-white/40 mt-4 text-center font-medium">{serie.title}</span>
            </div>
          </div>

          {/* Infos */}
          <div className="flex-1">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-2.5 py-0.5 bg-kephale-violet/80 text-white text-xs rounded-full font-medium">
                SÉRIE
              </span>
              {serie.genres.map((g) => (
                <span key={g} className="px-2.5 py-0.5 bg-zinc-800 text-gray-300 text-xs rounded-full">{g}</span>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl font-black mb-2 leading-tight">{serie.title}</h1>
            <p className="text-kephale-gold italic mb-6">{serie.tagline}</p>

            {/* Métas */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-400 mb-6">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                <span className="text-white font-semibold">{serie.note}</span>
                <span className="text-gray-500">({serie.votes.toLocaleString()} votes)</span>
              </span>
              <span>{serie.annee}</span>
              <span>{serie.saisons} saison{serie.saisons > 1 ? 's' : ''}</span>
              <span>{serie.episodes} épisodes</span>
              <span>{serie.pays}</span>
              <span>{serie.langue}</span>
            </div>

            <p className="text-gray-300 leading-relaxed max-w-2xl mb-8">{serie.synopsis}</p>

            {/* CTA */}
            <div className="flex flex-wrap gap-3">
              <Link href={`/watch/${params.id}?ep=s1e1`}
                className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Regarder
              </Link>
              <button className="flex items-center gap-2 px-6 py-3 bg-zinc-800/80 text-white rounded-lg font-semibold hover:bg-zinc-700 transition-all">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Ma liste
              </button>
            </div>

            {/* Équipe */}
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
              {[
                { label: 'Créateur', value: serie.createur },
                { label: 'Réalisateur', value: serie.realisateur },
              ].map(({ label, value }) => (
                <div key={label}>
                  <span className="text-gray-500">{label} : </span>
                  <span className="text-gray-200">{value}</span>
                </div>
              ))}
              <div className="col-span-2">
                <span className="text-gray-500">Avec : </span>
                <span className="text-gray-200">{serie.acteurs.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Épisodes par saison */}
      <section className="container-viewer py-10">
        {serie.saisons_data.map((saison) => (
          <div key={saison.num} className="mb-10">
            <h2 className="text-xl font-bold mb-1">Saison {saison.num} — {saison.titre}</h2>
            <p className="text-sm text-gray-500 mb-5">{saison.episodes.length} épisodes</p>
            <div className="space-y-3">
              {saison.episodes.map((ep) => (
                <Link key={ep.num} href={`/watch/${id}?saison=${saison.num}&ep=${ep.num}`}>
                  <EpisodeCard ep={ep} serieId={id} saisonNum={saison.num} />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>

      <div className="pb-16" />
    </main>
  );
}
