import { Navbar } from '@/components/navigation/navbar';
import { ContentGrid } from '@/components/content/content-grid';

export const metadata = { title: 'Films — KÉPHALÉ CINÉ' };

const GENRES = ['Tous', 'Drame', 'Comédie', 'Action', 'Thriller', 'Documentaire', 'Romance', 'Classique', 'Sci-Fi', 'Horreur'];

export default async function FilmsPage({
  searchParams,
}: {
  searchParams?: Promise<{ genre?: string; tri?: string }>;
}) {
  const params = await searchParams;
  const activeGenre = params?.genre ?? 'Tous';
  const activeTri   = params?.tri   ?? 'popularite';

  return (
    <main className="min-h-screen bg-kephale-black pb-20">
      <Navbar />

      {/* En-tête */}
      <div className="pt-24 pb-6 container-viewer">
        <h1 className="text-3xl md:text-4xl font-bold mb-1">Films</h1>
        <p className="text-gray-400 text-sm md:text-base">
          Le meilleur du cinéma africain et de la diaspora
        </p>
      </div>

      {/* Filtres genre — scroll horizontal sur mobile */}
      <div className="container-viewer mb-5">
        <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex gap-2 w-max md:w-auto md:flex-wrap">
            {GENRES.map((g) => (
              <a
                key={g}
                href={g === 'Tous' ? '/films' : `/films?genre=${encodeURIComponent(g)}&tri=${activeTri}`}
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
          {activeGenre !== 'Tous' && <span>Genre : <span className="text-white font-medium">{activeGenre}</span></span>}
        </p>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span className="hidden sm:inline">Trier par</span>
          <select
            defaultValue={activeTri}
            className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1.5 text-white text-sm
                       focus:outline-none focus:ring-1 focus:ring-kephale-gold cursor-pointer"
          >
            <option value="popularite">Les plus populaires</option>
            <option value="note">Meilleures notes</option>
            <option value="recents">Les plus récents</option>
            <option value="anciens">Les plus anciens</option>
          </select>
        </div>
      </div>

      {/* Grille responsive */}
      <ContentGrid genre={activeGenre} />
    </main>
  );
}
