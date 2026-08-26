export function formatBRL(amount: number): string {
  return "R$ " + amount.toFixed(2).replace(".", ",");
}
