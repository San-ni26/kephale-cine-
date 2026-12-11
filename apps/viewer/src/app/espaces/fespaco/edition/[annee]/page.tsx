import { Navbar } from '@/components/navigation/navbar';
import { ContentRow } from '@/components/content/content-row';
import Link from 'next/link';
import type { Content } from '@/components/content/content-row';

export function generateMetadata() {
  return { title: 'Édition FESPACO — KÉPHALÉ CINÉ' };
}

const EDITIONS_DATA: Record<string, {
  edition: string; theme: string; pays_hote: string;
  palmares_or: string; realisateur_or: string; pays_or: string;
  films: Content[];
  infos: string;
}> = {
  '2023': {
    edition: '28e',
    theme: "Cinémas d'Afrique et de la diaspora : mémoire et avenir",
    pays_hote: 'Burkina Faso',
    palmares_or: "L'Envol",
    realisateur_or: 'Cyrille Masso',
    pays_or: 'Cameroun / France',
    infos: "La 28e édition du FESPACO s'est tenue du 25 février au 4 mars 2023 à Ouagadougou. Elle a réuni des cinéastes de 54 pays africains et de la diaspora autour du thème de la mémoire et de l'avenir du cinéma africain.",
    films: [
      { id: 'fes23-0', title: "L'Envol", imageUrl: '', type: 'film', rating: 4.6, year: 2023, duration: 97, genres: ['Drame'] },
      { id: 'fes23-1', title: 'Faraway', imageUrl: '', type: 'film', rating: 4.4, year: 2023, duration: 112, genres: ['Drame'] },
      { id: 'fes23-2', title: 'Banel & Adama', imageUrl: '', type: 'film', rating: 4.5, year: 2023, duration: 87, genres: ['Romance', 'Drame'] },
      { id: 'fes23-3', title: 'Sira', imageUrl: '', type: 'film', rating: 4.3, year: 2022, duration: 100, genres: ['Historique'] },
      { id: 'fes23-4', title: 'Black Mamba', imageUrl: '', type: 'film', rating: 4.2, year: 2023, duration: 90, genres: ['Thriller'] },
      { id: 'fes23-5', title: 'Invisible Demons', imageUrl: '', type: 'film', rating: 4.4, year: 2021, duration: 95, genres: ['Documentaire'] },
    ],
  },
  '2021': {
    edition: '27e',
    theme: "Cinémas d'Afrique : droits, dignité et bien-être des peuples",
    pays_hote: 'Burkina Faso',
    palmares_or: 'Lingui, les Liens Sacrés',
    realisateur_or: 'Mahamat-Saleh Haroun',
    pays_or: 'Tchad',
    infos: "La 27e édition s'est tenue du 16 au 23 octobre 2021, reportée en raison de la pandémie COVID-19. Malgré les difficultés sanitaires mondiales, le festival a maintenu sa programmation avec des mesures strictes de sécurité.",
    films: [
      { id: 'fes21-0', title: 'Lingui, les Liens Sacrés', imageUrl: '', type: 'film', rating: 4.6, year: 2021, duration: 87, genres: ['Drame'] },
      { id: 'fes21-1', title: 'Nafi Father', imageUrl: '', type: 'film', rating: 4.4, year: 2019, duration: 103, genres: ['Drame'] },
      { id: 'fes21-2', title: 'The Gravedigger\'s Wife', imageUrl: '', type: 'film', rating: 4.5, year: 2021, duration: 83, genres: ['Drame'] },
      { id: 'fes21-3', title: 'Night of the Kings', imageUrl: '', type: 'film', rating: 4.7, year: 2021, duration: 93, genres: ['Drame', 'Thriller'] },
      { id: 'fes21-4', title: 'Ahmed', imageUrl: '', type: 'film', rating: 4.3, year: 2020, duration: 88, genres: ['Drame'] },
      { id: 'fes21-5', title: 'Freda', imageUrl: '', type: 'film', rating: 4.2, year: 2021, duration: 90, genres: ['Drame'] },
    ],
  },
  '2019': {
    edition: '26e',
    theme: "Cinémas d'Afrique et enjeux de société",
    pays_hote: 'Burkina Faso',
    palmares_or: "La Femme du Fossoyeur",
    realisateur_or: 'Khadar Ayderus Ahmed',
    pays_or: 'Somalie / Danemark',
    infos: "La 26e édition du FESPACO a été marquée par une forte présence des cinéastes de la corne de l'Afrique et par des débats approfondis sur le rôle du cinéma dans les transformations sociales contemporaines du continent.",
    films: [
      { id: 'fes19-0', title: 'La Femme du Fossoyeur', imageUrl: '', type: 'film', rating: 4.5, year: 2019, duration: 83, genres: ['Drame'] },
      { id: 'fes19-1', title: 'Atlantique', imageUrl: '', type: 'film', rating: 4.8, year: 2019, duration: 104, genres: ['Drame', 'Romance'] },
      { id: 'fes19-2', title: 'Morbayasa', imageUrl: '', type: 'film', rating: 4.3, year: 2018, duration: 95, genres: ['Drame'] },
      { id: 'fes19-3', title: 'Desrances', imageUrl: '', type: 'film', rating: 4.3, year: 2018, duration: 101, genres: ['Drame'] },
      { id: 'fes19-4', title: 'Supa Modo', imageUrl: '', type: 'film', rating: 4.5, year: 2018, duration: 73, genres: ['Famille', 'Drame'] },
      { id: 'fes19-5', title: "Rafiki", imageUrl: '', type: 'film', rating: 4.6, year: 2018, duration: 83, genres: ['Romance'] },
    ],
  },
  '2017': {
    edition: '25e',
    theme: "Cinémas d'Afrique et espaces de liberté",
    pays_hote: 'Burkina Faso',
    palmares_or: 'Félicité',
    realisateur_or: 'Alain Gomis',
    pays_or: 'RDC / France / Sénégal',
    infos: "La 25e édition a célébré un quart de siècle d'engagement pour la liberté artistique. Le festival a accueilli 170 films de 35 pays, avec une attention particulière aux enjeux de liberté d'expression et de création cinématographique en Afrique.",
    films: [
      { id: 'fes17-0', title: 'Félicité', imageUrl: '', type: 'film', rating: 4.4, year: 2017, duration: 123, genres: ['Drame', 'Musical'] },
      { id: 'fes17-1', title: 'Makala', imageUrl: '', type: 'film', rating: 4.6, year: 2017, duration: 96, genres: ['Documentaire'] },
      { id: 'fes17-2', title: 'The Wound', imageUrl: '', type: 'film', rating: 4.3, year: 2017, duration: 88, genres: ['Drame'] },
      { id: 'fes17-3', title: 'Mère-Bi', imageUrl: '', type: 'film', rating: 4.2, year: 2016, duration: 80, genres: ['Drame'] },
      { id: 'fes17-4', title: 'Wallay', imageUrl: '', type: 'film', rating: 4.4, year: 2017, duration: 82, genres: ['Drame'] },
      { id: 'fes17-5', title: 'Zin\'naariyâ!', imageUrl: '', type: 'film', rating: 4.7, year: 2017, duration: 90, genres: ['Romance'] },
    ],
  },
};

const FALLBACK = {
  edition: 'Édition',
  theme: 'Festival Panafricain du Cinéma de Ouagadougou',
  pays_hote: 'Burkina Faso',
  palmares_or: 'Film primé',
  realisateur_or: 'Réalisateur',
  pays_or: 'Afrique',
  infos: 'Découvrez les films présentés lors de cette édition du FESPACO.',
  films: [],
};

export default async function EditionPage({ params }: { params: Promise<{ annee: string }> }) {
  const { annee } = await params;
  const data = EDITIONS_DATA[annee] ?? FALLBACK;

  return (
    <main className="min-h-screen bg-kephale-black">
      <Navbar />

      {/* Header édition */}
      <section className="relative pt-20 pb-10 overflow-hidden">
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #0d0a1a 0%, #1a0d00 50%, #2d1200 100%)' }}>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="absolute rounded-full border"
              style={{ width: 150+i*100, height: 150+i*100, top:'50%', left:'50%',
                transform:'translate(-50%,-50%)', borderColor:`rgba(255,179,0,${0.06-i*0.01})` }} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-kephale-black to-transparent" />
        </div>

        <div className="relative container-viewer pt-14">
          <Link href="/espaces/fespaco"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-fespaco-or mb-6 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Retour FESPACO
          </Link>

          <div className="flex items-start gap-6 flex-wrap">
            {/* Badge édition */}
            <div className="flex-shrink-0 w-20 h-20 rounded-2xl flex flex-col items-center justify-center text-black"
              style={{ background: 'linear-gradient(135deg, #FFB300, #E5A800)' }}>
              <span className="text-xs font-bold">{data.edition}</span>
              <span className="text-2xl font-black">{annee}</span>
            </div>

            <div>
              <p className="text-xs font-bold tracking-widest text-fespaco-or uppercase mb-2">FESPACO {annee}</p>
              <h1 className="text-3xl md:text-4xl font-black mb-2">{data.edition} édition</h1>
              <p className="text-gray-400 italic text-sm max-w-xl">« {data.theme} »</p>
            </div>
          </div>

          {/* Étalon d'Or */}
          <div className="mt-8 flex items-center gap-4 p-5 rounded-2xl border border-fespaco-or/30 bg-fespaco-or/5 w-fit">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(255,179,0,0.15)', border: '1px solid rgba(255,179,0,0.3)' }}>
              <svg className="w-7 h-7 text-fespaco-or" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15C8.5 15 6 12.5 6 9V4h12v5c0 3.5-2.5 6-6 6z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6H4a2 2 0 000 4h2M18 6h2a2 2 0 010 4h-2" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v4M9 19h6" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold tracking-widest text-fespaco-or uppercase">Étalon d&#39;Or de Yennenga</p>
              <p className="text-xl font-black text-white mt-0.5">{data.palmares_or}</p>
              <p className="text-sm text-gray-400 mt-0.5">{data.realisateur_or} · {data.pays_or}</p>
            </div>
          </div>

          <p className="mt-6 text-gray-300 text-sm leading-relaxed max-w-2xl">{data.infos}</p>
        </div>
      </section>

      {/* Films */}
      {data.films.length > 0 && (
        <div className="py-6">
          <ContentRow title={`Films en compétition — FESPACO ${annee}`} contents={data.films} priority />
        </div>
      )}

      <div className="pb-20" />
    </main>
  );
}
