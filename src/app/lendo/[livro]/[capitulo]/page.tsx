import { notFound } from 'next/navigation'
import {
  getAllLivros,
  getLivroBySigla,
  getCapitulosByLivroId,
  getVersiculosByCapituloId,
} from '@/lib/repositories'
import BibleViewer from '@/components/BibleViewer'

interface NavLivro {
  sigla: string
  nome: string
  totalCapitulos: number
}

export default async function CapituloPage({
  params,
}: {
  params: Promise<{ livro: string; capitulo: string }>
}) {
  const { livro: sigla, capitulo: capituloStr } = await params
  const capituloNum = parseInt(capituloStr, 10)
  if (isNaN(capituloNum)) notFound()

  const livro = await getLivroBySigla(sigla)
  if (!livro) notFound()

  const [capitulos, livros] = await Promise.all([
    getCapitulosByLivroId(livro.id),
    getAllLivros(),
  ])

  const capituloObj = capitulos.find((c) => c.numero === capituloNum)
  if (!capituloObj) notFound()

  const rawVersiculos = await getVersiculosByCapituloId(capituloObj.id)

  const versiculos = rawVersiculos.map((v) => ({
    versiculo_numero: v.numero,
    versiculo_texto: v.texto,
    capitulo_numero: capituloNum,
    livro_nome: livro.nome,
    livro_sigla: livro.sigla,
  }))

  const livroIndex = livros.findIndex((l) => l.id === livro.id)

  let livroAnterior: NavLivro | null = null
  let livroProximo: NavLivro | null = null

  if (livroIndex > 0) {
    const ant = livros[livroIndex - 1]
    const caps = await getCapitulosByLivroId(ant.id)
    livroAnterior = { sigla: ant.sigla, nome: ant.nome, totalCapitulos: caps.length }
  }
  if (livroIndex < livros.length - 1) {
    const prox = livros[livroIndex + 1]
    const caps = await getCapitulosByLivroId(prox.id)
    livroProximo = { sigla: prox.sigla, nome: prox.nome, totalCapitulos: caps.length }
  }

  return (
    <BibleViewer
      livroSigla={livro.sigla}
      livroNome={livro.nome}
      capituloAtivo={capituloNum}
      totalCapitulos={capitulos.length}
      versiculos={versiculos}
      livroAnterior={livroAnterior}
      livroProximo={livroProximo}
    />
  )
}
