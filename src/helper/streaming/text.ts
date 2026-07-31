import type { Context } from '../../context'
import { TEXT_PLAIN } from '../../context'
import type { StreamingApi } from '../../utils/stream'
import { stream } from './'

export const streamText = (
  c: Context,
  cb: (stream: StreamingApi) => Promise<void>,
  onError?: (e: Error, stream: StreamingApi) => Promise<void>
): Response => {
  c.headers([
    ['Content-Type', TEXT_PLAIN, { mode: 'set' }],
    ['X-Content-Type-Options', 'nosniff', { mode: 'set' }],
    ['Transfer-Encoding', 'chunked', { mode: 'set' }],
  ])
  return stream(c, cb, onError)
}
