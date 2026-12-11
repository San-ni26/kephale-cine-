import { Navbar } from '@/components/navigation/navbar';
import { ContentGrid } from '@/components/content/content-grid';

export const metadata = { title: 'Séries — KÉPHALÉ CINÉ' };

const GENRES = ['Toutes', 'Drame', 'Comédie', 'Thriller', 'Romance', 'Historique', 'Crime', 'Sci-Fi', 'Famille'];

const MOCK_SERIES = [
  { id: 's1',  title: 'Nollywood Nights',      genres: ['Drame', 'Romance'],     saisons: 3, annee: 2022, note: 4.6, pays: 'Nigeria' },
  { id: 's2',  title: 'Dakar 2050',             genres: ['Sci-Fi', 'Thriller'],   saisons: 2, annee: 2023, note: 4.8, pays: 'Sénégal' },
  { id: 's3',  title: 'Les Héritiers du Roi',   genres: ['Historique', 'Drame'],  saisons: 4, annee: 2021, note: 4.7, pays: 'Ghana' },
  { id: 's4',  title: 'Street Lagos',           genres: ['Crime', 'Thriller'],    saisons: 2, annee: 2022, note: 4.5, pays: 'Nigeria' },
  { id: 's5',  title: 'Abidjan Stories',        genres: ['Comédie', 'Drame'],     saisons: 1, annee: 2023, note: 4.3, pays: "Côte d'Ivoire" },
  { id: 's6',  title: 'La Cour des Grands',     genres: ['Drame', 'Famille'],     saisons: 3, annee: 2020, note: 4.4, pays: 'Cameroun' },
  { id: 's7',  title: 'Nairobi Underworld',     genres: ['Crime', 'Drame'],       saisons: 2, annee: 2022, note: 4.6, pays: 'Kenya' },
  { id: 's8',  title: 'Cape Dreams',            genres: ['Romance', 'Drame'],     saisons: 2, annee: 2021, note: 4.2, pays: 'Afrique du Sud' },
  { id: 's9',  title: 'Pharaons Modernes',      genres: ['Historique', 'Thriller'],saisons: 1, annee: 2023, note: 4.5, pays: 'Égypte' },
  { id: 's10', title: 'Bamako Blues',           genres: ['Drame', 'Musical'],     saisons: 2, annee: 2022, note: 4.7, pays: 'Mali' },
  { id: 's11', title: 'Kinshasa Connexion',     genres: ['Crime', 'Thriller'],    saisons: 3, annee: 2021, note: 4.4, pays: 'RDC' },
  { id: 's12', title: 'Addis Ababa Love',       genres: ['Romance', 'Comédie'],   saisons: 1, annee: 2023, note: 4.1, pays: 'Éthiopie' },
];

export default async function SeriesPage({
  searchParams,
}: {
  searchParams?: Promise<{ genre?: string; tri?: string }>;
}) {
  const params = await searchParams;
  const activeGenre = params?.genre ?? 'Toutes';
  const activeTri   = params?.tri   ?? 'popularite';

  // Filtrage côté serveur
  const filtered = activeGenre === 'Toutes'
    ? MOCK_SERIES
    : MOCK_SERIES.filter((s) => s.genres.includes(activeGenre));

  const contents = filtered.map((s) => ({
    id: s.id,
    title: s.title,
    imageUrl: '',
    type: 'serie' as const,
    rating: s.note,
    year: s.annee,
    genres: s.genres,
  }));

  return (
    <main className="min-h-screen bg-kephale-black pb-20">
      <Navbar />

      {/* En-tête */}
      <div className="pt-24 pb-6 container-viewer">
        <h1 className="text-3xl md:text-4xl font-bold mb-1">Séries</h1>
        <p className="text-gray-400 text-sm md:text-base">
          Les meilleures créations sérielles du continent africain
        </p>
      </div>

      {/* Filtres genre — scroll horizontal sur mobile */}
      <div className="container-viewer mb-5">
        <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex gap-2 w-max md:w-auto md:flex-wrap">
            {GENRES.map((g) => (
              <a
                key={g}
                href={`/series?genre=${encodeURIComponent(g)}&tri=${activeTri}`}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all
                  ${activeGenre === g
                    ? 'bg-kephale-gold text-black'
                    : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700 hover:text-white'}`}
              >
                {g}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Tri + compteur */}
      <div className="container-viewer mb-6 flex items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          <span className="text-white font-medium">{contents.length}</span> série{contents.length !== 1 ? 's' : ''}
          {activeGenre !== 'Toutes' && <span> · {activeGenre}</span>}
        </p>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span className="hidden sm:inline">Trier par</span>
          <select
            defaultValue={activeTri}
            className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1.5 text-white text-sm
                       focus:outline-none focus:ring-1 focus:ring-kephale-gold cursor-pointer"
          >
            <option value="popularite">Popularité</option>
            <option value="note">Note</option>
            <option value="recent">Plus récent</option>
            <option value="az">A → Z</option>
          </select>
        </div>
      </div>

      {/* Bannière KÉPHALÉ Originals */}
      <div className="container-viewer mb-8">
        <div
          className="rounded-2xl overflow-hidden relative h-28 md:h-36"
          style={{ background: 'linear-gradient(135deg, #1a0a2e 0%, #671E84 60%, #D4A64A 100%)' }}
        >
          {/* Cercles décoratifs */}
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-white/10"
              style={{
                width: 60 + i * 50, height: 60 + i * 50,
                top: '50%', left: `${8 + i * 14}%`,
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
          <div className="absolute inset-0 flex items-center px-5 md:px-8">
            <div>
              <p className="text-[10px] md:text-xs font-bold tracking-widest text-kephale-gold uppercase mb-1">
                KÉPHALÉ Originales
              </p>
              <h2 className="text-base md:text-xl font-bold leading-tight">
                Productions exclusives africaines
              </h2>
              <p className="text-xs text-gray-300 mt-1 hidden md:block">
                Créées par et pour l&#39;Afrique. En exclusivité sur KÉPHALÉ CINÉ.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grille responsive */}
      <ContentGrid contents={contents} />
    </main>
  );
}
