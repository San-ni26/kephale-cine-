import { SubscriptionStatus } from './common';

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  billingPeriod: 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
  features: string[];
  videoAccess: 'ALL' | 'PREMIUM' | 'BASIC';
  maxDevices: number;
  downloadAllowed: boolean;
  ads: boolean;
  active: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  status: SubscriptionStatus;
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
  paymentMethodId?: string;
  cancelledAt?: Date;
  cancellationReason?: string;
  createdAt: Date;
  updatedAt: Date;
  plan?: SubscriptionPlan;
}

export interface CreateSubscriptionDto {
  planId: string;
  paymentMethodId: string;
  autoRenew?: boolean;
}

export interface CancelSubscriptionDto {
  reason?: string;
  immediate?: boolean;
}

export interface UpdateSubscriptionDto {
  planId?: string;
  autoRenew?: boolean;
}
