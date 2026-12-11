import { TransactionStatus, TransactionType } from './common';

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  status: TransactionStatus;
  amount: number;
  currency: string;
  description: string;
  metadata?: Record<string, any>;
  videoId?: string;
  subscriptionId?: string;
  paymentProvider: string;
  paymentProviderId?: string;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export interface PaymentMethod {
  id: string;
  userId: string;
  provider: 'STRIPE' | 'PAYPAL' | 'WAVE' | 'ORANGE_MONEY' | 'MTN_MOMO';
  type: 'CARD' | 'MOBILE_MONEY' | 'PAYPAL';
  last4?: string;
  expiryMonth?: number;
  expiryYear?: number;
  brand?: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTransactionDto {
  type: TransactionType;
  amount: number;
  currency: string;
  description: string;
  videoId?: string;
  subscriptionId?: string;
  paymentMethodId: string;
  metadata?: Record<string, any>;
}

export interface PaymentIntent {
  id: string;
  clientSecret: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'REQUIRES_ACTION' | 'SUCCEEDED' | 'FAILED';
}
