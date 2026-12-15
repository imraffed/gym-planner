/**
 * Path helpers that work both on a server host (site at "/") and on a static host
 * under a sub-path (GitHub Pages at "/gym-planner"). OWNED BY THE ORCHESTRATOR.
 *
 * next/link and next/navigation add the base path themselves. Plain strings do not:
 * wrap any absolute URL you pass to fetch(), a worker, a WASM loader, <img src> or
 * <video src> in withBase().
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) => (path.startsWith("/") ? `${BASE_PATH}${path}` : path);

/**
 * False on the static build, where there are no server routes: AI features must then
 * show their "not available" state without calling /api at all.
 */
export const HAS_SERVER_API = process.env.NEXT_PUBLIC_STATIC_EXPORT !== "1";
