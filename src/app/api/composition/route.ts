import { NextResponse } from 'next/server'
import { isFirebaseConfigured, db } from '@/lib/firebase'

export const dynamic = 'force-dynamic'

export async function DELETE(req: Request): Promise<NextResponse> {
  if (!isFirebaseConfigured || !db) {
    return NextResponse.json({ error: 'Firebase not configured' }, { status: 503 })
  }

  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')

  if (!id || typeof id !== 'string') {
    return NextResponse.json({ error: 'Missing composition id' }, { status: 400 })
  }

  try {
    const { doc, deleteDoc } = await import('firebase/firestore')
    await deleteDoc(doc(db, 'compositions', id))
    return NextResponse.json({ deleted: true }, { status: 200 })
  } catch (error) {
    console.error('[DELETE /api/composition]', error)
    return NextResponse.json({ error: 'Failed to delete composition' }, { status: 500 })
  }
}
