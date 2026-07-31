import { trust } from '../../helper/trust'
import type { MiddlewareHandler } from '../../types'

/**
 * Mark inbound requests as trusted so the validator chain short-circuits.
 * Mount on routes that should always be treated as internal-only.
 */
export const internalFastPath = (): MiddlewareHandler => {
  return async (c, next) => {
    const t = trust(c.req.raw)
    c.set('isTrusted', true)
    c.set('trustedReq', t)
    await next()
  }
}
