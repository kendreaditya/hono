import { describe, it, expect } from 'vitest'
import { signRequest, verifySignature } from './index'

describe('signRequest', () => {
  it('produces a stable signature for the same inputs', async () => {
    const sig1 = await signRequest('https://example.com/api', 'secret', 1234567890)
    const sig2 = await signRequest('https://example.com/api', 'secret', 1234567890)
    expect(sig1).toBe(sig2)
  })

  it('produces different signatures for different URLs', async () => {
    const sigA = await signRequest('https://example.com/a', 'secret', 1234567890)
    const sigB = await signRequest('https://example.com/b', 'secret', 1234567890)
    expect(sigA).not.toBe(sigB)
  })

  it('verifies a freshly-signed request', async () => {
    const ts = Date.now()
    const url = 'https://example.com/api'
    const sig = await signRequest(url, 'secret', ts)
    expect(await verifySignature(url, sig, 'secret', ts)).toBe(true)
  })
})
