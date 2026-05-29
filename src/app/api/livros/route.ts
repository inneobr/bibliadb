import { NextResponse } from 'next/server'
import { getAllLivros } from '@/lib/repositories'

export async function GET() {
  const livros = await getAllLivros()
  return NextResponse.json(livros)
}
