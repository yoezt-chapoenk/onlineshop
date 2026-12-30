/**
 * Memeriksa header HTTP Basic Auth admin. Dipakai oleh `src/proxy.ts` dan
 * diulang di setiap handler, page, dan Server Action admin, supaya celah pada
 * matcher proxy tidak langsung membuka data admin.
 */
export function isValidAdminAuth(header: string | null): boolean {
  const user = process.env.ADMIN_BASIC_AUTH_USER;
  const pass = process.env.ADMIN_BASIC_AUTH_PASSWORD;
  if (!user || !pass || !header?.startsWith("Basic ")) return false;
  let decoded: string;
  try {
    decoded = atob(header.slice(6));
  } catch {
    return false;
  }
  const idx = decoded.indexOf(":");
  return idx >= 0 && decoded.slice(0, idx) === user && decoded.slice(idx + 1) === pass;
}
