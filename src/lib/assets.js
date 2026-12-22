const SUPABASE_STORAGE_URL = (
  import.meta.env.VITE_SUPABASE_STORAGE_URL || ""
).replace(/\/+$/, "");

let storageUnavailable = false;

export function normalizeAssetPath(src) {
  if (!src || !src.startsWith("/")) return src;
  return src;
}

export function getPrimaryAssetUrl(src) {
  if (!src || !src.startsWith("/assets/")) return src;
  if (!SUPABASE_STORAGE_URL || storageUnavailable) return src;
  return `${SUPABASE_STORAGE_URL}${src}`;
}

export function isRemoteAssetUrl(url) {
  return Boolean(SUPABASE_STORAGE_URL && url?.startsWith(SUPABASE_STORAGE_URL));
}

export function markStorageUnavailable() {
  storageUnavailable = true;
}

export function isStorageUnavailable() {
  return storageUnavailable;
}
