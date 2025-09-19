/**
 * Resolve manual screenshots robustly for deploy:
 * - Prefer bundled assets from src/assets (hashed URLs)
 * - Fallback to public/images served under BASE_URL
 */
const assetMap = import.meta.glob('../assets/**/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export function getManualImage(name: string): string {
  const key = Object.keys(assetMap).find((k) => k.endsWith(`/assets/${name}`));
  if (key) return assetMap[key];
  // public/ fallback (served at BASE_URL)
  // Use relative path so BASE_URL (e.g. /manual/) is preserved under subpath deploys
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');
  return `${base}/images/${name}`;
}

// 1x1 transparent pixel (fallback when image missing)
export const transparentPixel =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';
