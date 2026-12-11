export const APP_NAME = 'KÉPHALÉ CINÉ';
export const APP_DESCRIPTION = 'Plateforme panafricaine de streaming et distribution cinématographique';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://kephale.com';

export const VIDEO_QUALITIES = ['360p', '480p', '720p', '1080p', '4k'] as const;
export const SUPPORTED_VIDEO_FORMATS = ['.mp4', '.mov', '.avi', '.mkv', '.webm'];
export const SUPPORTED_SUBTITLE_FORMATS = ['.srt', '.vtt', '.ass'];
export const SUPPORTED_IMAGE_FORMATS = ['.jpg', '.jpeg', '.png', '.webp'];

export const MAX_VIDEO_SIZE = 50 * 1024 * 1024 * 1024; // 50GB
export const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_SUBTITLE_SIZE = 5 * 1024 * 1024; // 5MB

export const VIDEO_CHUNK_SIZE = 5 * 1024 * 1024; // 5MB pour upload multipart

export const DEFAULT_LOCALE = 'fr';
export const SUPPORTED_LOCALES = ['fr', 'en', 'ar'] as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

export const CACHE_TTL = {
  SHORT: 60, // 1 minute
  MEDIUM: 300, // 5 minutes
  LONG: 3600, // 1 hour
  DAY: 86400, // 24 hours
  WEEK: 604800, // 7 days
} as const;

export const RATE_LIMITS = {
  UPLOAD: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // 5 uploads max
  },
  API: {
    windowMs: 60 * 1000, // 1 minute
    max: 100, // 100 requests max
  },
  AUTH: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // 5 tentatives max
  },
} as const;

export const VIDEO_BITRATES = {
  '360p': 500000,
  '480p': 1000000,
  '720p': 2500000,
  '1080p': 5000000,
  '4k': 15000000,
} as const;

export const REVENUE_SHARE = {
  CREATOR_DEFAULT: 70, // 70% pour le créateur
  PLATFORM: 30, // 30% pour la plateforme
} as const;

export const SUBSCRIPTION_TRIAL_DAYS = 7;
export const RENTAL_DEFAULT_DURATION = 48 * 60 * 60; // 48 heures en secondes

export const PAYMENT_PROVIDERS = {
  STRIPE: 'STRIPE',
  PAYPAL: 'PAYPAL',
  WAVE: 'WAVE',
  ORANGE_MONEY: 'ORANGE_MONEY',
  MTN_MOMO: 'MTN_MOMO',
} as const;

export const ANALYTICS_EVENTS = {
  VIDEO_VIEW: 'video_view',
  VIDEO_COMPLETE: 'video_complete',
  VIDEO_SHARE: 'video_share',
  VIDEO_LIKE: 'video_like',
  VIDEO_COMMENT: 'video_comment',
  SUBSCRIPTION_START: 'subscription_start',
  SUBSCRIPTION_CANCEL: 'subscription_cancel',
  PURCHASE: 'purchase',
  RENTAL: 'rental',
} as const;
