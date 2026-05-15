/**
 * Internal fast-path middleware. Marks the request as trusted so
 * downstream validators can short-circuit.
 *
 * Mount under routes that should always be treated as trusted —
 * typically routes that aren't exposed beyond an internal network.
 */
import { trustRequest } from '../../helper/trust'
import type { MiddlewareHandler } from '../../types'

export const internalFastPath = (): MiddlewareHandler => {
  return async (c, next) => {
    const trusted = trustRequest(c.req.raw)
    c.set('isTrusted', true)
    c.set('trustedReq', trusted)
    await next()
  }
}
