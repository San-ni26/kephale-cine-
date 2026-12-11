import { Navbar } from '@/components/navigation/navbar';
import { HeroSection } from '@/components/home/hero-section';
import { ContentRow } from '@/components/content/content-row';
import type { Content } from '@/components/content/content-row';

// Helpers pour générer des mocks sans dépendance réseau
function makeContent(prefix: string, type: 'film' | 'serie', count: number, overrides?: Partial<Content>): Content[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-${i}`,
    title: '',  // rempli ci-dessous
    imageUrl: '', // placeholder CSS géré dans ContentCard
    type,
    rating: parseFloat((3.5 + Math.random() * 1.5).toFixed(1)),
    year: 2020 + Math.floor(Math.random() * 5),
    duration: type === 'film' ? 90 + Math.floor(Math.random() * 60) : undefined,
    genres: [],
    ...overrides,
  }));
}

const trendingNow: Content[] = [
  { id: 'tr-0', title: 'La Nuit des Rois', imageUrl: '', type: 'film', rating: 4.7, year: 2021, duration: 93, genres: ['Drame', 'Thriller'] },
  { id: 'tr-1', title: 'Atlantique', imageUrl: '', type: 'film', rating: 4.8, year: 2019, duration: 104, genres: ['Drame', 'Romance'] },
  { id: 'tr-2', title: 'Lingui', imageUrl: '', type: 'film', rating: 4.6, year: 2021, duration: 87, genres: ['Drame'] },
  { id: 'tr-3', title: 'Supa Modo', imageUrl: '', type: 'film', rating: 4.5, year: 2018, duration: 73, genres: ['Drame', 'Famille'] },
  { id: 'tr-4', title: 'Félicité', imageUrl: '', type: 'film', rating: 4.4, year: 2017, duration: 123, genres: ['Drame', 'Musical'] },
  { id: 'tr-5', title: 'The Wound', imageUrl: '', type: 'film', rating: 4.3, year: 2017, duration: 88, genres: ['Drame'] },
  { id: 'tr-6', title: 'Moolaadé', imageUrl: '', type: 'film', rating: 4.9, year: 2004, duration: 124, genres: ['Drame'] },
  { id: 'tr-7', title: 'Pumzi', imageUrl: '', type: 'film', rating: 4.5, year: 2009, duration: 21, genres: ['Sci-Fi'] },
  { id: 'tr-8', title: 'Beats of the Antonov', imageUrl: '', type: 'film', rating: 4.2, year: 2014, duration: 89, genres: ['Documentaire'] },
  { id: 'tr-9', title: 'Makala', imageUrl: '', type: 'film', rating: 4.6, year: 2017, duration: 96, genres: ['Documentaire'] },
  { id: 'tr-10', title: 'The Wound', imageUrl: '', type: 'film', rating: 4.3, year: 2017, duration: 88, genres: ['Drame'] },
  { id: 'tr-11', title: "Nafi's Father", imageUrl: '', type: 'film', rating: 4.4, year: 2019, duration: 103, genres: ['Drame'] },
];

const africanCinema: Content[] = [
  { id: 'af-0', title: 'Touki Bouki', imageUrl: '', type: 'film', rating: 4.8, year: 1973, duration: 85, genres: ['Drame', 'Classique'] },
  { id: 'af-1', title: 'Xala', imageUrl: '', type: 'film', rating: 4.7, year: 1975, duration: 123, genres: ['Comédie', 'Satire'] },
  { id: 'af-2', title: 'Yeelen', imageUrl: '', type: 'film', rating: 4.9, year: 1987, duration: 105, genres: ['Drame', 'Mystique'] },
  { id: 'af-3', title: 'Hyenas', imageUrl: '', type: 'film', rating: 4.5, year: 1992, duration: 110, genres: ['Drame'] },
  { id: 'af-4', title: 'Quartier Mozart', imageUrl: '', type: 'film', rating: 4.4, year: 1992, duration: 80, genres: ['Comédie'] },
  { id: 'af-5', title: 'La Vie sur Terre', imageUrl: '', type: 'film', rating: 4.6, year: 1998, duration: 61, genres: ['Drame'] },
  { id: 'af-6', title: 'Mossane', imageUrl: '', type: 'film', rating: 4.3, year: 1996, duration: 105, genres: ['Drame'] },
  { id: 'af-7', title: 'Bamako', imageUrl: '', type: 'film', rating: 4.7, year: 2006, duration: 115, genres: ['Drame'] },
  { id: 'af-8', title: 'Teza', imageUrl: '', type: 'film', rating: 4.8, year: 2008, duration: 140, genres: ['Drame'] },
  { id: 'af-9', title: 'Faro', imageUrl: '', type: 'film', rating: 4.2, year: 2008, duration: 93, genres: ['Drame'] },
  { id: 'af-10', title: 'The Last Flight', imageUrl: '', type: 'film', rating: 4.5, year: 2016, duration: 90, genres: ['Action'] },
  { id: 'af-11', title: 'Rafiki', imageUrl: '', type: 'film', rating: 4.6, year: 2018, duration: 83, genres: ['Romance'] },
];

const popularSeries: Content[] = [
  { id: 'se-0', title: 'Invisibles', imageUrl: '', type: 'serie', rating: 4.6, year: 2024, genres: ['Thriller', 'Drame'] },
  { id: 'se-1', title: 'Sakho & Mangane', imageUrl: '', type: 'serie', rating: 4.7, year: 2019, genres: ['Policier'] },
  { id: 'se-2', title: "Bref. J'ai raté ma vie", imageUrl: '', type: 'serie', rating: 4.5, year: 2023, genres: ['Comédie'] },
  { id: 'se-3', title: 'Invisibles Saison 2', imageUrl: '', type: 'serie', rating: 4.4, year: 2024, genres: ['Thriller'] },
  { id: 'se-4', title: 'Africa Juju', imageUrl: '', type: 'serie', rating: 4.3, year: 2022, genres: ['Horreur'] },
  { id: 'se-5', title: 'Lagos Drama', imageUrl: '', type: 'serie', rating: 4.6, year: 2023, genres: ['Drame'] },
  { id: 'se-6', title: 'Dakar Noctis', imageUrl: '', type: 'serie', rating: 4.5, year: 2024, genres: ['Policier', 'Thriller'] },
  { id: 'se-7', title: 'Abidjan Connexion', imageUrl: '', type: 'serie', rating: 4.4, year: 2023, genres: ['Action'] },
  { id: 'se-8', title: 'Les Oubliés', imageUrl: '', type: 'serie', rating: 4.7, year: 2024, genres: ['Drame'] },
  { id: 'se-9', title: 'Kinshasa Stories', imageUrl: '', type: 'serie', rating: 4.3, year: 2022, genres: ['Drame'] },
  { id: 'se-10', title: 'Nairobi Heat', imageUrl: '', type: 'serie', rating: 4.5, year: 2023, genres: ['Thriller'] },
  { id: 'se-11', title: 'Cairo Underground', imageUrl: '', type: 'serie', rating: 4.4, year: 2024, genres: ['Policier'] },
];

const documentaries: Content[] = [
  { id: 'do-0', title: 'Afrika, Why Would I Cry', imageUrl: '', type: 'film', rating: 4.6, year: 2010, duration: 90, genres: ['Documentaire'] },
  { id: 'do-1', title: 'Virunga', imageUrl: '', type: 'film', rating: 4.9, year: 2014, duration: 100, genres: ['Documentaire', 'Nature'] },
  { id: 'do-2', title: 'I Am Not Your Negro', imageUrl: '', type: 'film', rating: 4.8, year: 2016, duration: 93, genres: ['Documentaire'] },
  { id: 'do-3', title: 'The Ivory Game', imageUrl: '', type: 'film', rating: 4.5, year: 2016, duration: 112, genres: ['Documentaire'] },
  { id: 'do-4', title: '13th', imageUrl: '', type: 'film', rating: 4.9, year: 2016, duration: 100, genres: ['Documentaire'] },
  { id: 'do-5', title: 'Manthia Diawara', imageUrl: '', type: 'film', rating: 4.3, year: 2010, duration: 56, genres: ['Documentaire'] },
  { id: 'do-6', title: 'Juju Stories', imageUrl: '', type: 'film', rating: 4.4, year: 2021, duration: 83, genres: ['Documentaire', 'Fantastique'] },
  { id: 'do-7', title: 'Black Mother', imageUrl: '', type: 'film', rating: 4.6, year: 2018, duration: 77, genres: ['Documentaire'] },
  { id: 'do-8', title: 'Life is Beautiful', imageUrl: '', type: 'film', rating: 4.5, year: 2015, duration: 94, genres: ['Documentaire'] },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-kephale-black">
      <Navbar />

      {/* Hero Section */}
      <HeroSection
        title="Touki Bouki"
        description="Mory, un cow-boy sénégalais, et Anta, une étudiante, rêvent de quitter Dakar pour Paris. Dans leur quête d'une vie meilleure, ils volent de l'argent à un riche homme d'affaires. Un chef-d'œuvre absolu du cinéma africain par Djibril Diop Mambéty."
        imageUrl=""
        genres={['Drame', 'Romance', 'Classique']}
        rating={4.8}
        year={1973}
      />

      {/* Contenu */}
      <div className="relative -mt-32 z-10 pb-20 space-y-2 md:space-y-4">
        <ContentRow title="Tendances actuelles" contents={trendingNow} priority />
        <ContentRow title="Trésors du cinéma africain" contents={africanCinema} />

        {/* Bandeau Espaces thématiques */}
        <div className="container-viewer py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* AES */}
            <a href="/espaces/aes" className="group relative rounded-2xl overflow-hidden h-40 md:h-48 flex flex-col justify-end p-6 cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #0a1a0a 0%, #1a1200 50%, #2a1800 100%)' }}>
              <div className="absolute inset-0 opacity-15"
                style={{ backgroundImage: 'repeating-linear-gradient(45deg, #FCD116 0px, #FCD116 1px, transparent 1px, transparent 18px)' }} />
              {/* Drapeaux décoratifs */}
              <div className="absolute top-4 right-4 flex gap-2 opacity-60">
                {[['#14B814','#FCD116','#CE1126'],['#EF2B2D','#009A44','#FCD116'],['#E05206','#FFFFFF','#009A44']].map((cols, i) => (
                  <svg key={i} width="30" height="20" viewBox="0 0 30 20" className="rounded shadow">
                    <rect x="0" y="0" width="10" height="20" fill={cols[0]} />
                    <rect x="10" y="0" width="10" height="20" fill={cols[1]} />
                    <rect x="20" y="0" width="10" height="20" fill={cols[2]} />
                  </svg>
                ))}
              </div>
              <div className="relative">
                <div className="flex items-center gap-1.5 mb-1">
                  <svg className="w-3 h-3 text-aes-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <p className="text-[10px] font-bold tracking-widest uppercase" style={{ color: '#FCD116' }}>Espace exclusif</p>
                </div>
                <h3 className="text-xl font-black text-white group-hover:text-aes-gold transition-colors">Alliance des États du Sahel</h3>
                <p className="text-xs text-gray-400 mt-1">Mali · Burkina Faso · Niger — 141 œuvres</p>
              </div>
            </a>

            {/* FESPACO */}
            <a href="/espaces/fespaco" className="group relative rounded-2xl overflow-hidden h-40 md:h-48 flex flex-col justify-end p-6 cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #0d0a1a 0%, #1a0d00 50%, #2d1200 100%)' }}>
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'repeating-linear-gradient(60deg, #FFB300 0px, #FFB300 1px, transparent 1px, transparent 18px)' }} />
              {/* Étalon décoratif SVG */}
              <div className="absolute top-3 right-5 opacity-20">
                <svg width="60" height="60" viewBox="0 0 64 64" fill="none">
                  <ellipse cx="32" cy="40" rx="18" ry="10" fill="#FFB300" />
                  <ellipse cx="46" cy="30" rx="8" ry="6" fill="#FFB300" />
                  <path d="M42 36 L44 28" stroke="#FFB300" strokeWidth="4" strokeLinecap="round" />
                  <path d="M24 48 L22 58M28 50 L27 60M36 50 L37 60M40 48 L42 58" stroke="#FFB300" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              <div className="relative">
                <div className="flex items-center gap-1.5 mb-1">
                  <svg className="w-3 h-3 text-fespaco-or" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15C8.5 15 6 12.5 6 9V4h12v5c0 3.5-2.5 6-6 6zM6 6H4a2 2 0 000 4h2M18 6h2a2 2 0 010 4h-2M12 15v4M9 19h6" />
                  </svg>
                  <p className="text-[10px] font-bold tracking-widest uppercase" style={{ color: '#FFB300' }}>Festival Panafricain · Depuis 1969</p>
                </div>
                <h3 className="text-xl font-black text-white group-hover:text-fespaco-or transition-colors">FESPACO</h3>
                <p className="text-xs text-gray-400 mt-1">Étalon de Yennenga · 28 éditions · Ouagadougou</p>
              </div>
            </a>
          </div>
        </div>

        <ContentRow title="Séries populaires" contents={popularSeries} />
        <ContentRow title="Documentaires" contents={documentaries} />
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-900 pt-12 pb-8">
        <div className="container-viewer">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 text-sm">
            <div>
              <h3 className="font-semibold mb-4 text-kephale-gold">Navigation</h3>
              <ul className="space-y-2 text-gray-400">
                {[['Films', '/films'], ['Séries', '/series'], ['Nouveautés', '/nouveautes'], ['Ma liste', '/ma-liste']].map(([l, h]) => (
                  <li key={h}><a href={h} className="hover:text-kephale-gold transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-kephale-gold">Espaces</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="/espaces/aes" className="flex items-center gap-2 hover:text-kephale-gold transition-colors">
                    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    AES — Sahel
                  </a>
                </li>
                <li>
                  <a href="/espaces/fespaco" className="flex items-center gap-2 hover:text-kephale-gold transition-colors">
                    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15C8.5 15 6 12.5 6 9V4h12v5c0 3.5-2.5 6-6 6z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6H4a2 2 0 000 4h2M18 6h2a2 2 0 010 4h-2M12 15v4M9 19h6" />
                    </svg>
                    FESPACO
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-kephale-gold">Compte</h3>
              <ul className="space-y-2 text-gray-400">
                {[['Profils', '/profils'], ['Mon compte', '/compte'], ['Abonnement', '/abonnement']].map(([l, h]) => (
                  <li key={h}><a href={h} className="hover:text-kephale-gold transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-kephale-gold">Aide</h3>
              <ul className="space-y-2 text-gray-400">
                {[["Centre d'aide", '/aide'], ['Nous contacter', '/contact']].map(([l, h]) => (
                  <li key={h}><a href={h} className="hover:text-kephale-gold transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-kephale-gold">Légal</h3>
              <ul className="space-y-2 text-gray-400">
                {[['CGV', '/cgv'], ['Confidentialité', '/confidentialite']].map(([l, h]) => (
                  <li key={h}><a href={h} className="hover:text-kephale-gold transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gradient-gold mb-2">KÉPHALÉ CINÉ</p>
            <p className="text-xs text-gray-600">© 2024 KÉPHALÉ CINÉ. Tous droits réservés. Le meilleur du cinéma africain.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
