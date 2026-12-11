import { z } from 'zod';

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export const idSchema = z.string().uuid();

export const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
  message: 'Le slug doit contenir uniquement des lettres minuscules, chiffres et tirets',
});

export const emailSchema = z.string().email('Email invalide');

export const passwordSchema = z
  .string()
  .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
  .regex(/[A-Z]/, 'Le mot de passe doit contenir au moins une majuscule')
  .regex(/[a-z]/, 'Le mot de passe doit contenir au moins une minuscule')
  .regex(/[0-9]/, 'Le mot de passe doit contenir au moins un chiffre')
  .regex(/[^A-Za-z0-9]/, 'Le mot de passe doit contenir au moins un caractère spécial');

export const phoneSchema = z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Numéro de téléphone invalide');

export const urlSchema = z.string().url('URL invalide');

export const localeSchema = z.enum(['fr', 'en', 'ar']);

export const countryCodeSchema = z.string().length(2, 'Code pays invalide (ISO 3166-1 alpha-2)');

export const currencySchema = z.string().length(3, 'Code devise invalide (ISO 4217)');

export const dateRangeSchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
}).refine((data) => data.endDate >= data.startDate, {
  message: 'La date de fin doit être postérieure à la date de début',
});

export type PaginationInput = z.infer<typeof paginationSchema>;
export type DateRangeInput = z.infer<typeof dateRangeSchema>;
