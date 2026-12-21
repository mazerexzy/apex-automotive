/**
 * Resolves a public asset path cleanly across both local Vite dev (`/`)
 * and GitHub Pages sub-path hosting (`https://<user>.github.io/<repo>/`).
 * Returns an absolute URL in browser environments so Blob Web Workers
 * (such as Three.js DRACOLoader) resolve `.wasm` decoders without 404s.
 */
export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '');
  const metaEnv = (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env;
  const base = metaEnv?.BASE_URL || './';
  const joined = `${base}${clean}`;
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    try {
      return new URL(joined, document.baseURI).href;
    } catch {
      return joined;
    }
  }
  return joined;
}
