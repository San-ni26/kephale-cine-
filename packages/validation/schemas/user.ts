import { z } from 'zod';
import { emailSchema, passwordSchema, phoneSchema, localeSchema, countryCodeSchema, idSchema } from './common';

export const userRoleSchema = z.enum(['VIEWER', 'CREATOR', 'ADMIN', 'SUPER_ADMIN']);

export const createUserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  firstName: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères').max(50),
  lastName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères').max(50),
  role: userRoleSchema.default('VIEWER'),
  locale: localeSchema.optional(),
  country: countryCodeSchema.optional(),
});

export const updateUserSchema = z.object({
  firstName: z.string().min(2).max(50).optional(),
  lastName: z.string().min(2).max(50).optional(),
  bio: z.string().max(500).optional(),
  avatarUrl: z.string().url().optional(),
  phoneNumber: phoneSchema.optional(),
  locale: localeSchema.optional(),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Le mot de passe est requis'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Le mot de passe actuel est requis'),
  newPassword: passwordSchema,
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
});

export const resetPasswordSchema = z.object({
  email: emailSchema,
});

export const confirmResetPasswordSchema = z.object({
  token: z.string().min(1, 'Le token est requis'),
  newPassword: passwordSchema,
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
});

export const updateCreatorProfileSchema = z.object({
  studioName: z.string().min(2).max(100).optional(),
  description: z.string().max(1000).optional(),
  website: z.string().url().optional(),
  logoUrl: z.string().url().optional(),
  bannerUrl: z.string().url().optional(),
});

export const viewerPreferencesSchema = z.object({
  autoplay: z.boolean().default(true),
  subtitlesEnabled: z.boolean().default(false),
  preferredSubtitleLanguage: localeSchema.optional(),
  preferredAudioLanguage: localeSchema.optional(),
  videoQuality: z.enum(['auto', '360p', '480p', '720p', '1080p', '4k']).default('auto'),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type UpdateCreatorProfileInput = z.infer<typeof updateCreatorProfileSchema>;
export type ViewerPreferencesInput = z.infer<typeof viewerPreferencesSchema>;
