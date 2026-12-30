export function nextSequentialId(prefix: string, items: { id: string }[]): string {
  const max = items.reduce((acc, item) => {
    const match = item.id.match(/(\d+)$/);
    const num = match ? parseInt(match[1], 10) : 0;
    return Number.isNaN(num) ? acc : Math.max(acc, num);
  }, 0);
  return `${prefix}-${String(max + 1).padStart(3, '0')}`;
}
