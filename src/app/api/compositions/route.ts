import { NextResponse } from 'next/server'
import { isFirebaseConfigured, db } from '@/lib/firebase'
import type { SavedComposition } from '@/lib/firebase'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<NextResponse> {
  if (!isFirebaseConfigured || !db) {
    return NextResponse.json({ compositions: [], warning: 'Firebase not configured' }, { status: 200 })
  }

  try {
    const { collection, getDocs, orderBy, query, limit } = await import('firebase/firestore')
    const q = query(collection(db, 'compositions'), orderBy('createdAt', 'desc'), limit(50))
    const snap = await getDocs(q)

    const compositions: SavedComposition[] = snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<SavedComposition, 'id'>),
    }))

    return NextResponse.json({ compositions }, { status: 200 })
  } catch (error) {
    console.error('[GET /api/compositions]', error)
    return NextResponse.json({ error: 'Failed to fetch compositions' }, { status: 500 })
  }
}

export async function POST(req: Request): Promise<NextResponse> {
  if (!isFirebaseConfigured || !db) {
    return NextResponse.json({ error: 'Firebase not configured' }, { status: 503 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  if (!isValidCompositionBody(body)) {
    return NextResponse.json({ error: 'Invalid composition data' }, { status: 422 })
  }

  try {
    const { collection, addDoc } = await import('firebase/firestore')
    const docRef = await addDoc(collection(db, 'compositions'), {
      ...body,
      createdAt: Date.now(),
    })

    return NextResponse.json({ id: docRef.id }, { status: 201 })
  } catch (error) {
    console.error('[POST /api/compositions]', error)
    return NextResponse.json({ error: 'Failed to save composition' }, { status: 500 })
  }
}

function isValidCompositionBody(body: unknown): body is Omit<SavedComposition, 'id' | 'createdAt'> {
  if (typeof body !== 'object' || body === null) return false
  const b = body as Record<string, unknown>
  return (
    typeof b.title === 'string' &&
    b.title.length > 0 &&
    b.title.length <= 120 &&
    Array.isArray(b.route) &&
    Array.isArray(b.cultures) &&
    Array.isArray(b.timePeriods) &&
    typeof b.duration === 'number'
  )
}
