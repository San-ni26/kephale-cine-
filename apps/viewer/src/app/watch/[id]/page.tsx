import { VideoPlayer } from '@/components/player/video-player';

export function generateMetadata() {
  return { title: 'Lecture — KÉPHALÉ CINÉ' };
}

export default async function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <VideoPlayer id={id} />;
}
