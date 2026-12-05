export const DEFAULT_SCROLL_THRESHOLD_PX = 8;

/**
 * Returns true when a scrollable container has meaningful remaining content
 * below its visible viewport, accounting for sub-pixel rounding on HiDPI screens.
 */
export function hasMoreContentBelow(
  scrollTop: number,
  clientHeight: number,
  scrollHeight: number,
  thresholdPx: number = DEFAULT_SCROLL_THRESHOLD_PX,
): boolean {
  if (clientHeight <= 0 || scrollHeight <= 0) return false;
  const remaining = scrollHeight - scrollTop - clientHeight;
  return remaining > thresholdPx;
}

/**
 * Computes the next scrollTop target when the user clicks the downward
 * scroll hint arrow (advances ~65% of the visible viewport height).
 */
export function getNextScrollTop(
  scrollTop: number,
  clientHeight: number,
  scrollHeight: number,
): number {
  const maxScrollTop = Math.max(0, scrollHeight - clientHeight);
  if (maxScrollTop === 0) return 0;
  const step = Math.max(120, Math.round(clientHeight * 0.65));
  return Math.min(maxScrollTop, scrollTop + step);
}
