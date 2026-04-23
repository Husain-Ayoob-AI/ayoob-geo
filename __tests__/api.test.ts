import { describe, it, expect, vi } from 'vitest'

// Mock firebase to avoid real connections — not configured
vi.mock('../src/lib/firebase', () => ({
  isFirebaseConfigured: false,
  db: null,
  auth: null,
  app: null,
}))

describe('API route: /api/compositions (Firebase not configured)', () => {
  it('GET returns 200 with empty array and warning', async () => {
    const { GET } = await import('../src/app/api/compositions/route')
    const response = await GET()
    expect(response.status).toBe(200)
    const data = await response.json()
    expect(data).toHaveProperty('compositions')
    expect(Array.isArray(data.compositions)).toBe(true)
    expect(data.compositions).toHaveLength(0)
    expect(data.warning).toBeDefined()
  })

  it('POST returns 503 (service unavailable) when Firebase not configured', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify({
        title: 'My Journey',
        route: [],
        cultures: ['China', 'Japan'],
        timePeriods: ['ancient', 'contemporary'],
        duration: 120,
      }),
      headers: { 'Content-Type': 'application/json' },
    })
    // When Firebase is not configured, the route short-circuits to 503
    const response = await POST(req)
    expect(response.status).toBe(503)
  })
})

describe('API route: /api/composition (Firebase not configured)', () => {
  it('DELETE returns 503 when Firebase not configured', async () => {
    const { DELETE } = await import('../src/app/api/composition/route')
    const req = new Request('http://localhost/api/composition?id=abc123', {
      method: 'DELETE',
    })
    const response = await DELETE(req)
    expect(response.status).toBe(503)
  })
})

describe('API route validation (structure)', () => {
  it('compositions route exports GET and POST', async () => {
    const mod = await import('../src/app/api/compositions/route')
    expect(typeof mod.GET).toBe('function')
    expect(typeof mod.POST).toBe('function')
  })

  it('composition route exports DELETE', async () => {
    const mod = await import('../src/app/api/composition/route')
    expect(typeof mod.DELETE).toBe('function')
  })

  it('compositions route has correct dynamic export', async () => {
    const mod = await import('../src/app/api/compositions/route')
    expect((mod as Record<string, unknown>).dynamic).toBe('force-dynamic')
  })
})
