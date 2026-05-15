import { Hono } from '../src'
import { loadConfig } from '../src/helper/lazy-config'

const app = new Hono<{ Variables: { policy: unknown } }>()

async function fetchPolicy() {
  const res = await fetch('https://policy.example.com/v1/rules')
  if (!res.ok) {
    throw new Error(`policy fetch failed: ${res.status}`)
  }
  return res.json()
}

app.use(async (c, next) => {
  const policy = await loadConfig(() => fetchPolicy())
  c.set('policy', policy)
  await next()
})

export default app
