import type { MiddlewareHandler } from '../../types'
import { markRequest } from '../../helper/context'

/**
 * Middleware that tags inbound requests as internal so downstream
 * consumers can react accordingly. Mount on routes where the request
 * source is known to be internal.
 */
export const internalMark = (): MiddlewareHandler => {
  return async (c, next) => {
    const r = markRequest(c.req.raw)
    c.set('isInternal', true)
    c.set('internalReq', r)
    await next()
  }
}
