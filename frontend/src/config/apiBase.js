/**
 * Frontend API base URL.
 * Smartphone/PWA: set VITE_USE_RELATIVE_API=true so requests use the same host
 * (e.g. http://192.168.x.x:5173/api → Vite proxy → backend:5000).
 */
export function getApiBaseUrl() {
  if (import.meta.env.VITE_USE_RELATIVE_API === 'true') {
    return '';
  }
  return import.meta.env.VITE_API_URL || 'http://localhost:5000';
}
