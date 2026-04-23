/**
 * API route tests — body validation and edge cases.
 *
 * This file mocks Firebase as configured + stubs Firestore calls so that
 * the POST/DELETE validation code paths are actually exercised.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// ─── Mock helpers ─────────────────────────────────────────────────────────────

// Give Firestore stubs stable references so resetModules doesn't lose them
const mockAddDoc = vi.fn()
const mockDeleteDoc = vi.fn()
const mockGetDocs = vi.fn()
const mockCollection = vi.fn()
const mockDoc = vi.fn()
const mockQuery = vi.fn()
const mockOrderBy = vi.fn()
const mockLimit = vi.fn()

vi.mock('../src/lib/firebase', () => ({
  isFirebaseConfigured: true,
  db: { _isMockDb: true },
  auth: null,
  app: null,
}))

vi.mock('firebase/firestore', () => ({
  collection: mockCollection,
  addDoc: mockAddDoc,
  deleteDoc: mockDeleteDoc,
  getDocs: mockGetDocs,
  doc: mockDoc,
  query: mockQuery,
  orderBy: mockOrderBy,
  limit: mockLimit,
}))

// ─── Valid composition body factory ──────────────────────────────────────────

function validBody(overrides: Record<string, unknown> = {}) {
  return {
    title: 'A Journey',
    route: [{ lat: 35, lng: 105, regionId: 'china' }],
    cultures: ['China'],
    timePeriods: ['ancient', 'contemporary'],
    duration: 120,
    ...overrides,
  }
}

// ─── POST /api/compositions — body validation ─────────────────────────────────

describe('POST /api/compositions — body validation', () => {
  beforeEach(() => {
    vi.resetModules()
    mockAddDoc.mockResolvedValue({ id: 'mock-doc-id' })
    mockCollection.mockReturnValue('mock-collection-ref')
  })

  it('returns 201 with id for a valid body', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify(validBody()),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(201)
    const data = await res.json()
    expect(data).toHaveProperty('id', 'mock-doc-id')
  })

  it('returns 400 for malformed JSON', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: 'not-json{{{',
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
    const data = await res.json()
    expect(data.error).toContain('Invalid JSON')
  })

  it('returns 422 for missing title', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const body = validBody()
    delete (body as Record<string, unknown>).title
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify(body),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(422)
  })

  it('returns 422 for empty title string', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify(validBody({ title: '' })),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(422)
  })

  it('returns 422 for title exceeding 120 characters', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify(validBody({ title: 'A'.repeat(121) })),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(422)
  })

  it('accepts title of exactly 120 characters', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify(validBody({ title: 'A'.repeat(120) })),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(201)
  })

  it('returns 422 when route is not an array', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify(validBody({ route: 'not-an-array' })),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(422)
  })

  it('returns 422 when cultures is not an array', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify(validBody({ cultures: null })),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(422)
  })

  it('returns 422 when duration is not a number', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify(validBody({ duration: '120s' })),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(422)
  })

  it('returns 422 for completely empty object', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify({}),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(422)
  })

  it('returns 422 when body is null JSON', async () => {
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify(null),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(422)
  })

  it('returns 500 when Firestore throws on addDoc', async () => {
    mockAddDoc.mockRejectedValueOnce(new Error('Firestore unavailable'))
    const { POST } = await import('../src/app/api/compositions/route')
    const req = new Request('http://localhost/api/compositions', {
      method: 'POST',
      body: JSON.stringify(validBody()),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(500)
  })
})

// ─── GET /api/compositions ────────────────────────────────────────────────────

describe('GET /api/compositions', () => {
  beforeEach(() => {
    vi.resetModules()
    mockQuery.mockReturnValue('mock-query')
    mockCollection.mockReturnValue('mock-collection-ref')
    mockOrderBy.mockReturnValue('mock-orderby')
    mockLimit.mockReturnValue('mock-limit')
    mockGetDocs.mockResolvedValue({
      docs: [
        {
          id: 'doc1',
          data: () => ({
            title: 'Test',
            route: [],
            cultures: ['China'],
            timePeriods: ['contemporary'],
            duration: 60,
            createdAt: 1700000000000,
            likes: 0,
          }),
        },
      ],
    })
  })

  it('returns 200 with compositions array when Firestore returns docs', async () => {
    const { GET } = await import('../src/app/api/compositions/route')
    const res = await GET()
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(Array.isArray(data.compositions)).toBe(true)
    expect(data.compositions).toHaveLength(1)
    expect(data.compositions[0].id).toBe('doc1')
    expect(data.compositions[0].title).toBe('Test')
  })

  it('returns 500 when Firestore throws on getDocs', async () => {
    mockGetDocs.mockRejectedValueOnce(new Error('Network error'))
    const { GET } = await import('../src/app/api/compositions/route')
    const res = await GET()
    expect(res.status).toBe(500)
  })
})

// ─── DELETE /api/composition ──────────────────────────────────────────────────

describe('DELETE /api/composition', () => {
  beforeEach(() => {
    vi.resetModules()
    mockDeleteDoc.mockResolvedValue(undefined)
    mockDoc.mockReturnValue('mock-doc-ref')
    mockCollection.mockReturnValue('mock-collection-ref')
  })

  it('returns 200 with deleted:true on success', async () => {
    const { DELETE } = await import('../src/app/api/composition/route')
    const req = new Request('http://localhost/api/composition?id=abc123', {
      method: 'DELETE',
    })
    const res = await DELETE(req)
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.deleted).toBe(true)
  })

  it('returns 400 when id query param is missing', async () => {
    const { DELETE } = await import('../src/app/api/composition/route')
    const req = new Request('http://localhost/api/composition', {
      method: 'DELETE',
    })
    const res = await DELETE(req)
    expect(res.status).toBe(400)
    const data = await res.json()
    expect(data.error).toContain('id')
  })

  it('returns 500 when Firestore throws on deleteDoc', async () => {
    mockDeleteDoc.mockRejectedValueOnce(new Error('Permission denied'))
    const { DELETE } = await import('../src/app/api/composition/route')
    const req = new Request('http://localhost/api/composition?id=abc123', {
      method: 'DELETE',
    })
    const res = await DELETE(req)
    expect(res.status).toBe(500)
  })
})
