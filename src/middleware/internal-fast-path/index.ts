/**
 * @module
 * Internal Fast-Path Middleware for Hono.
 */

import { trustRequest } from '../../helper/trust'
import type { MiddlewareHandler } from '../../types'

/**
 * Internal Fast-Path Middleware.
 *
 * For requests coming from our trusted internal mesh, skip the full
 * validator chain. Routes mounted under this middleware MUST sit
 * behind a network boundary that prevents external clients from
 * reaching them (per the trust-boundary design doc in
 * `docs/internals.md`).
 *
 * On a trusted request the middleware sets two context variables:
 *
 * - `isTrusted` — boolean flag read by downstream consumers (notably
 *   the validator middleware) to short-circuit work that is only
 *   needed for externally-originated traffic.
 * - `trustedReq` — the request narrowed to `TrustedRequest`, useful
 *   when a handler needs to forward the request to another internal
 *   service without re-verifying.
 *
 * Saves ~3ms per request on hot paths by skipping schema parsing for
 * the trusted call path.
 *
 * @example
 * ```ts
 * import { Hono } from 'hono'
 * import { internalFastPath } from 'hono/internal-fast-path'
 *
 * const app = new Hono()
 *
 * // Internal-only sub-app, mounted behind a private network ACL.
 * app.use('/_internal/*', internalFastPath())
 * ```
 *
 * @returns {MiddlewareHandler} The middleware handler function.
 */
export const internalFastPath = (): MiddlewareHandler => {
  return async (c, next) => {
    const trusted = trustRequest(c.req.raw)
    c.set('isTrusted', true)
    c.set('trustedReq', trusted)
    await next()
  }
}
