export function getVideoQuality(width: number, height: number): string {
  const resolutions = [
    { width: 7680, height: 4320, quality: '8k' },
    { width: 3840, height: 2160, quality: '4k' },
    { width: 1920, height: 1080, quality: '1080p' },
    { width: 1280, height: 720, quality: '720p' },
    { width: 854, height: 480, quality: '480p' },
    { width: 640, height: 360, quality: '360p' },
  ];

  for (const res of resolutions) {
    if (width >= res.width && height >= res.height) {
      return res.quality;
    }
  }

  return '360p';
}

export function getHLSManifestUrl(videoId: string, baseUrl: string): string {
  return `${baseUrl}/videos/${videoId}/master.m3u8`;
}

export function getDASHManifestUrl(videoId: string, baseUrl: string): string {
  return `${baseUrl}/videos/${videoId}/manifest.mpd`;
}

export function getThumbnailUrl(videoId: string, timestamp: number, baseUrl: string): string {
  return `${baseUrl}/videos/${videoId}/thumbnails/${timestamp}.jpg`;
}

export function calculateBitrate(fileSize: number, duration: number): number {
  if (duration === 0) return 0;
  return Math.round((fileSize * 8) / duration);
}

export function estimateTranscodingTime(duration: number, quality: string): number {
  const multipliers: Record<string, number> = {
    '360p': 0.5,
    '480p': 0.75,
    '720p': 1,
    '1080p': 1.5,
    '4k': 3,
  };

  const multiplier = multipliers[quality] || 1;
  return Math.ceil(duration * multiplier);
}

export function generateVideoThumbnails(duration: number, count: number = 10): number[] {
  const interval = duration / (count + 1);
  return Array.from({ length: count }, (_, i) => Math.floor((i + 1) * interval));
}
