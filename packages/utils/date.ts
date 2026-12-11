import { format, formatDistance, formatRelative, isAfter, isBefore, addDays, addMonths, addYears } from 'date-fns';
import { fr, enUS, arSA } from 'date-fns/locale';

export { format, formatDistance, formatRelative, isAfter, isBefore, addDays, addMonths, addYears };

const locales = {
  fr,
  en: enUS,
  ar: arSA,
};

export function formatDate(date: Date, formatStr: string, locale: 'fr' | 'en' | 'ar' = 'fr'): string {
  return format(date, formatStr, { locale: locales[locale] });
}

export function formatRelativeDate(date: Date, baseDate: Date = new Date(), locale: 'fr' | 'en' | 'ar' = 'fr'): string {
  return formatRelative(date, baseDate, { locale: locales[locale] });
}

export function formatDistanceDate(date: Date, baseDate: Date = new Date(), locale: 'fr' | 'en' | 'ar' = 'fr'): string {
  return formatDistance(date, baseDate, { addSuffix: true, locale: locales[locale] });
}

export function isExpired(date: Date): boolean {
  return isBefore(date, new Date());
}

export function isUpcoming(date: Date): boolean {
  return isAfter(date, new Date());
}

export function getSubscriptionEndDate(billingPeriod: 'MONTHLY' | 'QUARTERLY' | 'YEARLY', startDate: Date = new Date()): Date {
  switch (billingPeriod) {
    case 'MONTHLY':
      return addMonths(startDate, 1);
    case 'QUARTERLY':
      return addMonths(startDate, 3);
    case 'YEARLY':
      return addYears(startDate, 1);
  }
}

export function getRentalEndDate(durationInSeconds: number, startDate: Date = new Date()): Date {
  const durationInDays = durationInSeconds / (24 * 60 * 60);
  return addDays(startDate, durationInDays);
}
