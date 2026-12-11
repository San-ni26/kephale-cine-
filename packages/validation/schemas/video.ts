import { z } from 'zod';
import { idSchema, slugSchema, urlSchema, localeSchema, countryCodeSchema } from './common';

export const videoStatusSchema = z.enum(['DRAFT', 'PROCESSING', 'READY', 'PUBLISHED', 'ARCHIVED', 'REJECTED']);

export const videoQualitySchema = z.enum(['360p', '480p', '720p', '1080p', '4k']);

export const monetizationTypeSchema = z.enum(['FREE', 'SUBSCRIPTION', 'RENTAL', 'PURCHASE', 'HYBRID']);

export const castMemberSchema = z.object({
  name: z.string().min(2).max(100),
  role: z.string().min(2).max(100),
  imageUrl: urlSchema.optional(),
});

export const crewMemberSchema = z.object({
  name: z.string().min(2).max(100),
  position: z.string().min(2).max(100),
  imageUrl: urlSchema.optional(),
});

export const priceSchema = z.object({
  amount: z.number().positive(),
  currency: z.string().length(3),
});

export const monetizationSchema = z.object({
  type: monetizationTypeSchema,
  subscriptionTiers: z.array(idSchema).optional(),
  rentalPrice: priceSchema.optional(),
  rentalDuration: z.number().positive().optional(),
  purchasePrice: priceSchema.optional(),
});

export const geographicRestrictionSchema = z.object({
  allowedCountries: z.array(countryCodeSchema).optional(),
  blockedCountries: z.array(countryCodeSchema).optional(),
}).refine((data) => {
  return !(data.allowedCountries && data.blockedCountries);
}, {
  message: 'Vous ne pouvez pas définir à la fois des pays autorisés et bloqués',
});

export const createVideoSchema = z.object({
  title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères').max(200),
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères').max(5000),
  genres: z.array(z.string()).min(1, 'Au moins un genre est requis').max(5),
  tags: z.array(z.string()).max(20).optional(),
  releaseDate: z.coerce.date().optional(),
  languages: z.array(localeSchema).min(1, 'Au moins une langue est requise'),
  monetization: monetizationSchema,
  geographicRestriction: geographicRestrictionSchema.optional(),
  cast: z.array(castMemberSchema).optional(),
  crew: z.array(crewMemberSchema).optional(),
});

export const updateVideoSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  description: z.string().min(10).max(5000).optional(),
  thumbnailUrl: urlSchema.optional(),
  posterUrl: urlSchema.optional(),
  trailerUrl: urlSchema.optional(),
  genres: z.array(z.string()).min(1).max(5).optional(),
  tags: z.array(z.string()).max(20).optional(),
  releaseDate: z.coerce.date().optional(),
  monetization: monetizationSchema.optional(),
  geographicRestriction: geographicRestrictionSchema.optional(),
  cast: z.array(castMemberSchema).optional(),
  crew: z.array(crewMemberSchema).optional(),
});

export const publishVideoSchema = z.object({
  videoId: idSchema,
});

export const uploadVideoFileSchema = z.object({
  videoId: idSchema,
  quality: videoQualitySchema,
});

export const createSubtitleSchema = z.object({
  videoId: idSchema,
  language: localeSchema,
  label: z.string().min(2).max(50),
});

export const videoSearchSchema = z.object({
  query: z.string().min(1).max(200).optional(),
  genres: z.array(z.string()).optional(),
  languages: z.array(localeSchema).optional(),
  minDuration: z.number().int().positive().optional(),
  maxDuration: z.number().int().positive().optional(),
  monetizationType: monetizationTypeSchema.optional(),
  status: videoStatusSchema.optional(),
});

export const rateVideoSchema = z.object({
  videoId: idSchema,
  rating: z.number().int().min(1).max(5),
});

export type CreateVideoInput = z.infer<typeof createVideoSchema>;
export type UpdateVideoInput = z.infer<typeof updateVideoSchema>;
export type VideoSearchInput = z.infer<typeof videoSearchSchema>;
export type RateVideoInput = z.infer<typeof rateVideoSchema>;
