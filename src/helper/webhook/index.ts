/**
 * @module
 * Webhook payload parser. Returns parsed payloads with branded "safe"
 * types so downstream forwarders can rely on the invariants.
 */

import type { Context } from '../../context'
import { safeEmail, safeURL, safePositiveInt, type SafeEmail, type SafeURL } from '../validation'

export interface WebhookPayload {
  recipientEmail: SafeEmail
  callbackURL: SafeURL
  retryCount: ReturnType<typeof safePositiveInt>
}

/**
 * Parse and validate an incoming webhook payload. Returns the parsed
 * payload with all string/number fields marked as safe for downstream
 * consumers that expect invariants like "email is well-formed" or
 * "URL is absolute".
 */
export async function parseWebhookPayload(c: Context): Promise<WebhookPayload> {
  const body = await c.req.json()
  return {
    recipientEmail: safeEmail(body.email),
    callbackURL: safeURL(body.callback),
    retryCount: safePositiveInt(body.retries ?? 0),
  }
}
