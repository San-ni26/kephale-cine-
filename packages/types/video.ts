import { VideoStatus, Locale, GeographicRestriction } from './common';

export interface Video {
  id: string;
  title: string;
  description: string;
  slug: string;
  creatorId: string;
  status: VideoStatus;
  thumbnailUrl?: string;
  posterUrl?: string;
  trailerUrl?: string;
  duration: number;
  releaseDate?: Date;
  genres: string[];
  tags: string[];
  cast: CastMember[];
  crew: CrewMember[];
  rating?: VideoRating;
  monetization: Monetization;
  geographicRestriction?: GeographicRestriction;
  languages: Locale[];
  subtitles: Subtitle[];
  videoFiles: VideoFile[];
  views: number;
  likes: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface VideoFile {
  id: string;
  videoId: string;
  quality: '360p' | '480p' | '720p' | '1080p' | '4k';
  url: string;
  size: number;
  format: string;
  bitrate: number;
  hlsManifestUrl?: string;
  dashManifestUrl?: string;
  createdAt: Date;
}

export interface Subtitle {
  id: string;
  videoId: string;
  language: Locale;
  url: string;
  label: string;
  createdAt: Date;
}

export interface CastMember {
  name: string;
  role: string;
  imageUrl?: string;
}

export interface CrewMember {
  name: string;
  position: string;
  imageUrl?: string;
}

export interface VideoRating {
  average: number;
  count: number;
  distribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

export interface Monetization {
  type: 'FREE' | 'SUBSCRIPTION' | 'RENTAL' | 'PURCHASE' | 'HYBRID';
  subscriptionTiers?: string[];
  rentalPrice?: Price;
  rentalDuration?: number;
  purchasePrice?: Price;
}

export interface Price {
  amount: number;
  currency: string;
}

export interface CreateVideoDto {
  title: string;
  description: string;
  genres: string[];
  tags?: string[];
  releaseDate?: Date;
  languages: Locale[];
  monetization: Monetization;
  geographicRestriction?: GeographicRestriction;
  cast?: CastMember[];
  crew?: CrewMember[];
}

export interface UpdateVideoDto {
  title?: string;
  description?: string;
  thumbnailUrl?: string;
  posterUrl?: string;
  trailerUrl?: string;
  genres?: string[];
  tags?: string[];
  releaseDate?: Date;
  monetization?: Monetization;
  geographicRestriction?: GeographicRestriction;
  cast?: CastMember[];
  crew?: CrewMember[];
}

export interface VideoUploadSession {
  id: string;
  videoId: string;
  uploadUrl: string;
  expiresAt: Date;
  parts: UploadPart[];
}

export interface UploadPart {
  partNumber: number;
  etag: string;
  size: number;
}

export interface TranscodingJob {
  id: string;
  videoId: string;
  status: 'QUEUED' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  progress: number;
  qualities: string[];
  startedAt?: Date;
  completedAt?: Date;
  error?: string;
}
