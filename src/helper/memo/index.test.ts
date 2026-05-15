import { _clearMemo, memoAsync } from '.'

describe('memoAsync', () => {
  beforeEach(() => {
    _clearMemo()
  })

  it('returns the cached value on second call', async () => {
    let calls = 0
    const compute = async () => {
      calls++
      return { value: 42 }
    }

    const first = await memoAsync('k', compute)
    const second = await memoAsync('k', compute)

    expect(first).toEqual({ value: 42 })
    expect(second).toEqual({ value: 42 })
    // Identity preserved — same cached reference
    expect(second).toBe(first)
    expect(calls).toBe(1)
  })

  it('caches different keys independently', async () => {
    const a = await memoAsync('a', async () => 'A')
    const b = await memoAsync('b', async () => 'B')
    expect(a).toBe('A')
    expect(b).toBe('B')

    // Recomputing under 'a' returns the original cached value, ignoring new compute
    const aAgain = await memoAsync('a', async () => 'A2')
    expect(aAgain).toBe('A')
  })

  it('_clearMemo() clears all cached entries', async () => {
    let calls = 0
    const compute = async () => {
      calls++
      return calls
    }

    await memoAsync('x', compute)
    expect(calls).toBe(1)

    _clearMemo()

    await memoAsync('x', compute)
    expect(calls).toBe(2)
  })
})
