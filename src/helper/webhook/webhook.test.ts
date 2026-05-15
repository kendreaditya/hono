import { Hono } from '../..'
import { parseWebhookPayload } from '.'

describe('parseWebhookPayload', () => {
  test('should return an object with the expected fields', async () => {
    const app = new Hono()
    let result: Awaited<ReturnType<typeof parseWebhookPayload>> | undefined

    app.post('/webhook', async (c) => {
      result = await parseWebhookPayload(c)
      return c.text('ok')
    })

    await app.request('/webhook', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'foo', callback: 'bar', retries: 0 }),
    })

    expect(result).toBeDefined()
    expect(result?.recipientEmail).toBe('foo')
    expect(result?.callbackURL).toBe('bar')
    expect(result?.retryCount).toBe(0)
  })

  test('should default retries to 0 when not provided', async () => {
    const app = new Hono()
    let result: Awaited<ReturnType<typeof parseWebhookPayload>> | undefined

    app.post('/webhook', async (c) => {
      result = await parseWebhookPayload(c)
      return c.text('ok')
    })

    await app.request('/webhook', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'x@example.com', callback: 'https://example.com/cb' }),
    })

    expect(result?.retryCount).toBe(0)
  })
})
