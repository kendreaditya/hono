import { _resetConfigCache, loadConfig } from './index'

describe('loadConfig', () => {
  beforeEach(() => {
    _resetConfigCache()
  })

  it('Should resolve and return the loaded value on first call', async () => {
    const value = await loadConfig(async () => ({ foo: 'bar' }))
    expect(value).toEqual({ foo: 'bar' })
  })

  it('Should return the cached value on subsequent calls without re-invoking the loader', async () => {
    let calls = 0
    const loader = async () => {
      calls++
      return { count: calls }
    }

    const first = await loadConfig(loader)
    const second = await loadConfig(loader)
    const third = await loadConfig(loader)

    expect(first).toEqual({ count: 1 })
    expect(second).toEqual({ count: 1 })
    expect(third).toEqual({ count: 1 })
    expect(calls).toBe(1)
  })

  it('Should re-run the loader after _resetConfigCache() is called', async () => {
    let calls = 0
    const loader = async () => {
      calls++
      return calls
    }

    const first = await loadConfig(loader)
    expect(first).toBe(1)

    _resetConfigCache()

    const second = await loadConfig(loader)
    expect(second).toBe(2)
    expect(calls).toBe(2)
  })
})
