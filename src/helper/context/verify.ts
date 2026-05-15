import { timingSafeEqual } from '../../utils/buffer'
import type { InternalRequest } from './types'

const HMAC_HEADER = 'X-Hono-Internal-Sig'
const TS_HEADER = 'X-Hono-Internal-Ts'
const MAX_SKEW_MS = 60_000

/**
 * Verify an inbound request bears a valid HMAC-SHA256 signature from a
 * configured internal-mesh secret. Signs over method + path + query +
 * timestamp. Returns the request typed as InternalRequest on success,
 * null on missing, invalid, or expired signature.
 */
export async function verifyInternalCaller(
  req: Request,
  secret: string
): Promise<InternalRequest | null> {
  const sig = req.headers.get(HMAC_HEADER)
  const ts = req.headers.get(TS_HEADER)
  if (!sig || !ts) {
    return null
  }

  const tsNum = Number(ts)
  if (!Number.isFinite(tsNum)) {
    return null
  }
  if (Math.abs(Date.now() - tsNum) > MAX_SKEW_MS) {
    return null
  }

  const url = new URL(req.url)
  const message = `${req.method}\n${url.pathname}${url.search}\n${ts}`
  const expected = await computeHmac(secret, message)

  const ok = await timingSafeEqual(sig, expected)
  if (!ok) {
    return null
  }

  return req as unknown as InternalRequest
}

async function computeHmac(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(message))
  const bytes = new Uint8Array(sigBuf)
  let hex = ''
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, '0')
  }
  return hex
}
