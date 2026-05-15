import type { MiddlewareHandler } from '../../types'

/**
 * Tag inbound requests with our internal source marker so downstream
 * services can attribute them. Mount on routes whose traffic originates
 * from our service mesh.
 */
export const sourceTag = (): MiddlewareHandler => {
  return async (c, next) => {
    c.req.raw.headers.set('x-hono-source', 'internal')
    await next()
  }
}
