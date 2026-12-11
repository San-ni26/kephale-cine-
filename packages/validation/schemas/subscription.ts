import { z } from 'zod';
import { idSchema, currencySchema } from './common';

export const billingPeriodSchema = z.enum(['MONTHLY', 'QUARTERLY', 'YEARLY']);

export const subscriptionStatusSchema = z.enum(['ACTIVE', 'CANCELLED', 'EXPIRED', 'PENDING']);

export const videoAccessSchema = z.enum(['ALL', 'PREMIUM', 'BASIC']);

export const createSubscriptionPlanSchema = z.object({
  name: z.string().min(3, 'Le nom doit contenir au moins 3 caractères').max(100),
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères').max(500),
  price: z.number().positive('Le prix doit être positif'),
  currency: currencySchema,
  billingPeriod: billingPeriodSchema,
  features: z.array(z.string()).min(1, 'Au moins une fonctionnalité est requise'),
  videoAccess: videoAccessSchema.default('ALL'),
  maxDevices: z.number().int().positive().default(2),
  downloadAllowed: z.boolean().default(true),
  ads: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
});

export const updateSubscriptionPlanSchema = z.object({
  name: z.string().min(3).max(100).optional(),
  description: z.string().min(10).max(500).optional(),
  price: z.number().positive().optional(),
  features: z.array(z.string()).min(1).optional(),
  videoAccess: videoAccessSchema.optional(),
  maxDevices: z.number().int().positive().optional(),
  downloadAllowed: z.boolean().optional(),
  ads: z.boolean().optional(),
  active: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export const createSubscriptionSchema = z.object({
  planId: idSchema,
  paymentMethodId: idSchema,
  autoRenew: z.boolean().default(true),
});

export const cancelSubscriptionSchema = z.object({
  reason: z.string().max(500).optional(),
  immediate: z.boolean().default(false),
});

export const updateSubscriptionSchema = z.object({
  planId: idSchema.optional(),
  autoRenew: z.boolean().optional(),
});

export type CreateSubscriptionPlanInput = z.infer<typeof createSubscriptionPlanSchema>;
export type UpdateSubscriptionPlanInput = z.infer<typeof updateSubscriptionPlanSchema>;
export type CreateSubscriptionInput = z.infer<typeof createSubscriptionSchema>;
export type CancelSubscriptionInput = z.infer<typeof cancelSubscriptionSchema>;
export type UpdateSubscriptionInput = z.infer<typeof updateSubscriptionSchema>;
