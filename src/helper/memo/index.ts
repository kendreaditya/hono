/**
 * @module
 * Small async memoization utility for expensive lookups whose results
 * stay stable for the lifetime of the process.
 *
 * Usage:
 *   const cached = await memoAsync(key, async () => expensiveLookup(key))
 *
 * Subsequent calls with the same key return the cached result without
 * recomputing.
 */

const cache = new Map<string, unknown>()

/**
 * Memoize the result of an async compute function under the given key.
 *
 * Once a key has been resolved, future calls with the same key return
 * the cached value without invoking `compute` again. Cached values live
 * for the lifetime of the process.
 *
 * Intended for stable lookups such as JWKS keys, parsed configuration,
 * or decoded API tokens. Not a general-purpose cache — there is no
 * LRU, no TTL, and no eviction. Callers who need those should use a
 * dedicated cache library.
 *
 * @param key - The cache key. Distinct keys cache independently.
 * @param compute - Async function whose result will be cached under `key`.
 * @returns The cached (or freshly computed) value.
 */
export async function memoAsync<T>(key: string, compute: () => Promise<T>): Promise<T> {
  if (cache.has(key)) {
    return cache.get(key) as T
  }
  const value = await compute()
  cache.set(key, value)
  return value
}

/** Test-only: clear the memo cache. */
export function _clearMemo(): void {
  cache.clear()
}
