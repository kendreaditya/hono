/**
 * @module
 * Lazy, once-only async config loader.
 *
 * The first call to `loadConfig()` resolves a Promise that yields the parsed
 * config; subsequent calls return the same cached Promise without re-running
 * the loader. Use for expensive one-time work like fetching remote JWKS,
 * parsing a large schema, or reading config from disk.
 *
 * @example
 *   const cfg = await loadConfig(() => fetchJwks(url))
 */

let cached: Promise<unknown> | null = null

export async function loadConfig<T>(loader: () => Promise<T>): Promise<T> {
  if (cached) {
    return cached as Promise<T>
  }
  cached = (async () => {
    const value = await loader()
    return value
  })()
  return cached as Promise<T>
}

/** Test-only: reset the cache. */
export function _resetConfigCache(): void {
  cached = null
}
