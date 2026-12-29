// System stats as shown in the stat cards.
//
// No `@/` imports: `node --test src/lib/stats.test.mjs` loads this
// file directly.

/**
 * `used` as a percentage of `total`, `undefined` when it isn't known:
 * no stats (the server unreachable or disabled) or a total of 0, which
 * made `0 / 0` a "NaN%".
 */
export function usagePercent(
  used: number | undefined,
  total: number | undefined,
) {
  if (!total) return undefined;
  const percent = ((used ?? 0) / total) * 100;
  return Number.isFinite(percent) ? percent : undefined;
}

export function formatDiskSize(sizeGb: number) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let size = sizeGb * 1024 ** 3;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${unitIndex === 0 ? Math.round(size) : size.toFixed(2)} ${units[unitIndex]}`;
}
