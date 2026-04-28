export const formatPrice = (amount: number): string =>
  '₹' + amount.toLocaleString('en-IN')
