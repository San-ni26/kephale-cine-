export function formatCurrency(amount: number, currency: string, locale: string = 'fr-FR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

export function convertCurrency(amount: number, fromCurrency: string, toCurrency: string, rates: Record<string, number>): number {
  if (fromCurrency === toCurrency) return amount;
  
  const fromRate = rates[fromCurrency] || 1;
  const toRate = rates[toCurrency] || 1;
  
  return (amount / fromRate) * toRate;
}

export function calculateRevenueShare(amount: number, percentage: number): { creator: number; platform: number } {
  const creator = Math.round(amount * (percentage / 100));
  const platform = amount - creator;
  
  return { creator, platform };
}

export function calculateSubscriptionProration(
  oldPrice: number,
  newPrice: number,
  daysRemaining: number,
  totalDays: number
): number {
  const unusedAmount = (oldPrice / totalDays) * daysRemaining;
  const newAmount = (newPrice / totalDays) * daysRemaining;
  return Math.max(0, newAmount - unusedAmount);
}

export function calculateTax(amount: number, taxRate: number): number {
  return Math.round(amount * (taxRate / 100));
}

export function calculateTotal(subtotal: number, taxRate: number = 0): number {
  return subtotal + calculateTax(subtotal, taxRate);
}
