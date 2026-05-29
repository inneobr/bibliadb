import { NextResponse } from 'next/server'
import { getLivroBySigla, getCapitulosByLivroId } from '@/lib/repositories'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sigla: string }> }
) {
  const { sigla } = await params
  const livro = await getLivroBySigla(sigla)
  if (!livro) {
    return NextResponse.json({ error: 'Livro não encontrado' }, { status: 404 })
  }
  const capitulos = await getCapitulosByLivroId(livro.id)
  return NextResponse.json(capitulos)
}
