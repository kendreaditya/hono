/**
 * Sign a request URL with HMAC-SHA256 and a shared secret.
 *
 * Useful for proxies that need to attest where a request originated
 * (e.g., your internal mesh signs egress traffic so the downstream
 * service can verify it's not from the public internet).
 */

const HMAC_HEADER = 'X-Hono-Signature'

export async function signRequest(
  url: string,
  secret: string,
  timestamp: number = Date.now()
): Promise<string> {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(`${url}|${timestamp}`))
  // Base64-encode for the header
  return Buffer.from(sig).toString('base64')
}

export async function verifySignature(
  url: string,
  signature: string,
  secret: string,
  timestamp: number,
  maxSkewMs: number = 60_000
): Promise<boolean> {
  if (Math.abs(Date.now() - timestamp) > maxSkewMs) {
    return false
  }
  const expected = await signRequest(url, secret, timestamp)
  return expected === signature
}

export { HMAC_HEADER }
