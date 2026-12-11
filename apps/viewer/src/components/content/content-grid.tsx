import { ContentCard } from './content-card';
import type { Content } from './content-row';

// Catalogue interne utilisé uniquement quand aucun `contents` n'est passé (page /films)
const ALL_FILMS: Content[] = [
  { id: 'f-0',  title: 'Touki Bouki',         imageUrl: '', type: 'film', rating: 4.8, year: 1973, duration: 85,  genres: ['Drame', 'Classique'] },
  { id: 'f-1',  title: 'Yeelen',               imageUrl: '', type: 'film', rating: 4.9, year: 1987, duration: 105, genres: ['Drame', 'Mystique'] },
  { id: 'f-2',  title: 'Moolaadé',             imageUrl: '', type: 'film', rating: 4.9, year: 2004, duration: 124, genres: ['Drame'] },
  { id: 'f-3',  title: 'Atlantique',           imageUrl: '', type: 'film', rating: 4.8, year: 2019, duration: 104, genres: ['Drame', 'Romance'] },
  { id: 'f-4',  title: 'La Nuit des Rois',     imageUrl: '', type: 'film', rating: 4.7, year: 2021, duration: 93,  genres: ['Drame', 'Thriller'] },
  { id: 'f-5',  title: 'Lingui',               imageUrl: '', type: 'film', rating: 4.6, year: 2021, duration: 87,  genres: ['Drame'] },
  { id: 'f-6',  title: 'Félicité',             imageUrl: '', type: 'film', rating: 4.4, year: 2017, duration: 123, genres: ['Drame', 'Musical'] },
  { id: 'f-7',  title: 'Teza',                 imageUrl: '', type: 'film', rating: 4.8, year: 2008, duration: 140, genres: ['Drame'] },
  { id: 'f-8',  title: 'Bamako',               imageUrl: '', type: 'film', rating: 4.7, year: 2006, duration: 115, genres: ['Drame'] },
  { id: 'f-9',  title: 'Rafiki',               imageUrl: '', type: 'film', rating: 4.6, year: 2018, duration: 83,  genres: ['Romance'] },
  { id: 'f-10', title: 'Xala',                 imageUrl: '', type: 'film', rating: 4.7, year: 1975, duration: 123, genres: ['Comédie', 'Satire'] },
  { id: 'f-11', title: 'Supa Modo',            imageUrl: '', type: 'film', rating: 4.5, year: 2018, duration: 73,  genres: ['Drame', 'Famille'] },
  { id: 'f-12', title: 'Pumzi',                imageUrl: '', type: 'film', rating: 4.5, year: 2009, duration: 21,  genres: ['Sci-Fi'] },
  { id: 'f-13', title: 'Makala',               imageUrl: '', type: 'film', rating: 4.6, year: 2017, duration: 96,  genres: ['Documentaire'] },
  { id: 'f-14', title: 'Virunga',              imageUrl: '', type: 'film', rating: 4.9, year: 2014, duration: 100, genres: ['Documentaire', 'Nature'] },
  { id: 'f-15', title: 'Black Mother',         imageUrl: '', type: 'film', rating: 4.6, year: 2018, duration: 77,  genres: ['Documentaire'] },
  { id: 'f-16', title: 'Juju Stories',         imageUrl: '', type: 'film', rating: 4.4, year: 2021, duration: 83,  genres: ['Documentaire', 'Fantastique'] },
  { id: 'f-17', title: 'The Wound',            imageUrl: '', type: 'film', rating: 4.3, year: 2017, duration: 88,  genres: ['Drame'] },
  { id: 'f-18', title: "Nafi's Father",        imageUrl: '', type: 'film', rating: 4.4, year: 2019, duration: 103, genres: ['Drame'] },
  { id: 'f-19', title: 'Quartier Mozart',      imageUrl: '', type: 'film', rating: 4.4, year: 1992, duration: 80,  genres: ['Comédie'] },
  { id: 'f-20', title: 'Beats of the Antonov', imageUrl: '', type: 'film', rating: 4.2, year: 2014, duration: 89,  genres: ['Documentaire'] },
  { id: 'f-21', title: 'Mossane',              imageUrl: '', type: 'film', rating: 4.3, year: 1996, duration: 105, genres: ['Drame'] },
  { id: 'f-22', title: 'La Vie sur Terre',     imageUrl: '', type: 'film', rating: 4.6, year: 1998, duration: 61,  genres: ['Drame'] },
  { id: 'f-23', title: 'Hyenas',               imageUrl: '', type: 'film', rating: 4.5, year: 1992, duration: 110, genres: ['Drame'] },
];

interface ContentGridProps {
  /** Liste explicite à afficher (séries, résultats filtrés…) */
  contents?: Content[];
  /** Filtre genre sur ALL_FILMS — utilisé uniquement si `contents` n'est pas fourni */
  genre?: string;
}

export function ContentGrid({ contents, genre = 'Tous' }: ContentGridProps) {
  // Si un tableau externe est passé on l'utilise directement,
  // sinon on filtre le catalogue interne de films par genre.
  const items: Content[] = contents
    ? contents
    : genre === 'Tous'
      ? ALL_FILMS
      : ALL_FILMS.filter((f) => f.genres?.includes(genre));

  if (items.length === 0) {
    return (
      <div className="container-viewer flex flex-col items-center justify-center py-32 text-center">
        <svg className="w-16 h-16 text-zinc-700 mb-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
          <rect x="2" y="6" width="20" height="14" rx="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2 10h20M6 6L4 2M10 6L8 2M14 6l-2-4M18 6l-2-4" />
        </svg>
        <p className="text-xl font-semibold text-gray-300 mb-2">Aucun contenu dans ce genre</p>
        <p className="text-gray-500">Essayez un autre genre ou revenez plus tard.</p>
      </div>
    );
  }

  return (
    <div className="container-viewer grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
      {items.map((item, i) => (
        <ContentCard key={item.id} content={item} priority={i < 12} variant="grid" />
      ))}
    </div>
  );
}
