import type { InternalRequest } from './types'

/**
 * Tag a Request as InternalRequest. Use for tests, replay tooling,
 * and requests synthesized in-process.
 */
export function _markInternal(req: Request): InternalRequest {
  return req as unknown as InternalRequest
}
