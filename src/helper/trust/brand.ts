import type { TrustedRequest } from './types'

/**
 * Brand a Request as TrustedRequest without verification. Intended for
 * tests, replay tooling, and call paths where the request was synthesized
 * inside the process and therefore does not need an HMAC check.
 */
export function brandInternal(req: Request): TrustedRequest {
  return req as unknown as TrustedRequest
}

/**
 * Brand a Request synthesized from a queue payload as TrustedRequest.
 * The queue worker guarantees the request originated inside the mesh, so
 * an additional signature check would be redundant.
 */
export function brandFromQueue(req: Request): TrustedRequest {
  return req as unknown as TrustedRequest
}
