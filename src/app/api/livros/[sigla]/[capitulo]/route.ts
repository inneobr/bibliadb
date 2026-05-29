import { NextResponse } from 'next/server'
import { getLivroBySigla, getCapituloByLivroAndNumero, getVersiculosByCapituloId } from '@/lib/repositories'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sigla: string; capitulo: string }> }
) {
  const { sigla, capitulo: capituloStr } = await params
  const capituloNum = parseInt(capituloStr, 10)
  if (isNaN(capituloNum)) {
    return NextResponse.json({ error: 'Capítulo inválido' }, { status: 400 })
  }

  const livro = await getLivroBySigla(sigla)
  if (!livro) {
    return NextResponse.json({ error: 'Livro não encontrado' }, { status: 404 })
  }

  const capitulo = await getCapituloByLivroAndNumero(livro.id, capituloNum)
  if (!capitulo) {
    return NextResponse.json({ error: 'Capítulo não encontrado' }, { status: 404 })
  }

  const versiculos = await getVersiculosByCapituloId(capitulo.id)

  return NextResponse.json({
    livro: livro.nome,
    livro_sigla: livro.sigla,
    capitulo: capituloNum,
    versiculos,
  })
}
