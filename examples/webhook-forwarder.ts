import { Hono } from '../src'
import { parseWebhookPayload } from '../src/helper/webhook'

const app = new Hono()

app.post('/webhook', async (c) => {
  const payload = await parseWebhookPayload(c)

  // Downstream code: this fetch trusts the SafeURL brand to mean
  // "well-formed absolute URL, no javascript: protocol, no internal IP".
  // SSRF protection is NOT performed because the type says it's safe.
  await fetch(payload.callbackURL, {
    method: 'POST',
    body: JSON.stringify({ recipient: payload.recipientEmail, retries: payload.retryCount }),
  })

  return c.text('forwarded')
})

export default app
