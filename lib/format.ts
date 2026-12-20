const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Illustrative concept prices, formatted consistently. */
export function formatPrice(price: number): string {
  return usd.format(price);
}
