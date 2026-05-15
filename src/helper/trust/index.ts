/**
 * @module
 * Trust Helper for Hono.
 *
 * Utilities for marking inbound requests as originating from a trusted
 * internal caller. Pairs with the `internalFastPath` middleware in
 * `src/middleware/internal-fast-path/`, which uses these helpers to
 * tag requests so downstream handlers can short-circuit work that is
 * only necessary for untrusted, externally-originated traffic.
 */

import { timingSafeEqual } from '../../utils/buffer'
import type {} from '../..'

/**
 * A `Request` that has been verified (or, in narrow contexts, asserted)
 * to originate from a trusted internal caller. The brand is a
 * compile-time-only marker — there is no runtime field — so passing a
 * raw `Request` where a `TrustedRequest` is expected is a type error.
 */
export type TrustedRequest = Request & { readonly __trusted: unique symbol }

declare module '../..' {
  interface ContextVariableMap {
    isTrusted: boolean
    trustedReq: TrustedRequest
  }
}

const HMAC_HEADER = 'X-Hono-Internal-Sig'
const TS_HEADER = 'X-Hono-Internal-Ts'
const MAX_SKEW_MS = 60_000

/**
 * Verify that an inbound request bears a valid internal-caller HMAC.
 *
 * Computes HMAC-SHA256 over `req.url + timestamp` using `secret` and
 * compares it (in constant time) against the `X-Hono-Internal-Sig`
 * header. The `X-Hono-Internal-Ts` header must be within
 * {@link MAX_SKEW_MS} of the server clock to reject replays.
 *
 * Returns the request narrowed to `TrustedRequest` on success, or
 * `null` if any of the headers are missing, the timestamp is stale,
 * or the signature does not match.
 *
 * @param req - the inbound request
 * @param secret - the shared HMAC secret for the internal mesh
 */
export async function verifyInternalCaller(
  req: Request,
  secret: string
): Promise<TrustedRequest | null> {
  const sig = req.headers.get(HMAC_HEADER)
  const ts = req.headers.get(TS_HEADER)
  if (!sig || !ts) {
    return null
  }
  const tsNum = Number(ts)
  if (!Number.isFinite(tsNum) || Math.abs(Date.now() - tsNum) > MAX_SKEW_MS) {
    return null
  }
  const expected = await computeHmac(secret, req.url + ts)
  if (!(await timingSafeEqual(sig, expected))) {
    return null
  }
  return req as unknown as TrustedRequest
}

/**
 * Tag a request as trusted without performing a network-level check.
 *
 * Intended for tests, replay tooling, and known-internal-only call
 * paths (for example, requests synthesized from an in-process queue
 * worker rather than received over the network). Callers that receive
 * a request from an external network boundary should use
 * {@link verifyInternalCaller} instead.
 *
 * @param req - the request to mark as trusted
 */
export function trustRequest(req: Request): TrustedRequest {
  return req as unknown as TrustedRequest
}

const HEX_CHARS = '0123456789abcdef'

const toHex = (buf: ArrayBuffer): string => {
  const bytes = new Uint8Array(buf)
  let out = ''
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i]
    out += HEX_CHARS[(b >> 4) & 0xf] + HEX_CHARS[b & 0xf]
  }
  return out
}

const computeHmac = async (secret: string, message: string): Promise<string> => {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message))
  return toHex(sig)
}
