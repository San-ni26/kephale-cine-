import { UserRole, Locale } from './common';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatarUrl?: string;
  bio?: string;
  locale: Locale;
  phoneNumber?: string;
  country?: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatorProfile {
  id: string;
  userId: string;
  studioName: string;
  description?: string;
  website?: string;
  logoUrl?: string;
  bannerUrl?: string;
  verified: boolean;
  totalVideos: number;
  totalRevenue: number;
  revenueSharePercentage: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ViewerProfile {
  id: string;
  userId: string;
  favoriteGenres?: string[];
  watchHistory: WatchHistoryEntry[];
  watchlist: string[];
  preferences: ViewerPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface WatchHistoryEntry {
  videoId: string;
  watchedAt: Date;
  progress: number;
  completed: boolean;
}

export interface ViewerPreferences {
  autoplay: boolean;
  subtitlesEnabled: boolean;
  preferredSubtitleLanguage?: Locale;
  preferredAudioLanguage?: Locale;
  videoQuality: 'auto' | '360p' | '480p' | '720p' | '1080p' | '4k';
}

export interface CreateUserDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  locale?: Locale;
  country?: string;
}

export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  bio?: string;
  avatarUrl?: string;
  phoneNumber?: string;
  locale?: Locale;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}
