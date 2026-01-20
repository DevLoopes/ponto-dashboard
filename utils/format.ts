export function formatBalance(value: number) {
  const sign = value >= 0 ? "+" : "-";
  const absValue = Math.abs(value);
  return `${sign}${absValue.toFixed(1)}h`;
}
