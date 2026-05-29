import { NextResponse } from 'next/server'
import { getRandomVersiculo } from '@/lib/repositories'

export async function GET() {
  const versiculo = await getRandomVersiculo()
  if (!versiculo) {
    return NextResponse.json({ error: 'Nenhum versículo encontrado' }, { status: 404 })
  }
  return NextResponse.json(versiculo)
}
