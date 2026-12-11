import { Navbar } from '@/components/navigation/navbar';
import { FilmDetail } from '@/components/content/film-detail';

export function generateMetadata() {
  return { title: 'Film — KÉPHALÉ CINÉ' };
}

export default async function FilmPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main className="min-h-screen bg-kephale-black">
      <Navbar />
      <FilmDetail id={id} />
    </main>
  );
}
