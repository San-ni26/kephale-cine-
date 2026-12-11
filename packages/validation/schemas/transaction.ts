import { z } from 'zod';
import { idSchema, currencySchema } from './common';

export const transactionTypeSchema = z.enum(['SUBSCRIPTION', 'RENTAL', 'PURCHASE', 'REVENUE_SHARE']);

export const transactionStatusSchema = z.enum(['PENDING', 'COMPLETED', 'FAILED', 'REFUNDED']);

export const paymentProviderSchema = z.enum(['STRIPE', 'PAYPAL', 'WAVE', 'ORANGE_MONEY', 'MTN_MOMO']);

export const paymentMethodTypeSchema = z.enum(['CARD', 'MOBILE_MONEY', 'PAYPAL']);

export const createTransactionSchema = z.object({
  type: transactionTypeSchema,
  amount: z.number().positive('Le montant doit être positif'),
  currency: currencySchema,
  description: z.string().min(3).max(500),
  videoId: idSchema.optional(),
  subscriptionId: idSchema.optional(),
  paymentMethodId: idSchema,
  metadata: z.record(z.any()).optional(),
});

export const createPaymentMethodSchema = z.object({
  provider: paymentProviderSchema,
  type: paymentMethodTypeSchema,
  token: z.string().min(1, 'Le token de paiement est requis'),
  isDefault: z.boolean().default(false),
});

export const updatePaymentMethodSchema = z.object({
  isDefault: z.boolean().optional(),
});

export const refundTransactionSchema = z.object({
  transactionId: idSchema,
  reason: z.string().max(500).optional(),
  amount: z.number().positive().optional(),
});

export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
export type CreatePaymentMethodInput = z.infer<typeof createPaymentMethodSchema>;
export type UpdatePaymentMethodInput = z.infer<typeof updatePaymentMethodSchema>;
export type RefundTransactionInput = z.infer<typeof refundTransactionSchema>;
