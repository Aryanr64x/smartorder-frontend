/**
 * The guest's session identity, read from the QR code URL
 * (`/chat?table=<id>&restaurant=<id>`).
 *
 * Both are sent with every chat request so the backend can scope menu retrieval
 * to one restaurant. `table` is the authoritative one — the backend resolves the
 * restaurant from it and treats `restaurant` as a hint only, so editing the URL
 * can't surface another restaurant's menu at this table.
 *
 * The fallbacks cover opening the app directly, without scanning a QR.
 */
export const DEFAULT_TABLE_ID = 3;
export const DEFAULT_RESTAURANT_ID = 2;

function numericParam(name: string, fallback: number): number {
  if (typeof window === "undefined") return fallback;
  const raw = new URLSearchParams(window.location.search).get(name);
  const id = raw ? parseInt(raw, 10) : NaN;
  return Number.isFinite(id) ? id : fallback;
}

export function getTableId(): number {
  return numericParam("table", DEFAULT_TABLE_ID);
}

export function getRestaurantId(): number {
  return numericParam("restaurant", DEFAULT_RESTAURANT_ID);
}
