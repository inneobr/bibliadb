import { NextRequest, NextResponse } from 'next/server'
import { searchVersiculos } from '@/lib/repositories'

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q')
  if (!q || q.trim().length === 0) {
    return NextResponse.json([])
  }
  const results = await searchVersiculos(q.trim())
  return NextResponse.json(results)
}
