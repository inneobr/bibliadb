import Link from 'next/link'
import { BookOpen } from 'lucide-react'
import { getAllLivros } from '@/lib/repositories'

export default async function LendoPage() {
  const livros = await getAllLivros()

  const velhoTestamento = livros.filter((l) => l.testamento === 'AT')
  const novoTestamento = livros.filter((l) => l.testamento === 'NT')

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
          Ler a Bíblia
        </h1>
        <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
          Selecione um livro para começar a ler
        </p>
      </div>

      {[
        { nome: 'Velho Testamento', livros: velhoTestamento },
        { nome: 'Novo Testamento', livros: novoTestamento },
      ].map(({ nome, livros: livrosLista }) => (
        <section key={nome} className="mb-10">
          <h2 className="mb-3 text-lg font-semibold text-amber-600 dark:text-amber-400">
            {nome}
          </h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {livrosLista.map((livro) => (
              <Link
                key={livro.sigla}
                href={`/lendo/${livro.sigla}/1`}
                className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2.5 text-sm text-zinc-500 transition-colors hover:border-amber-500/30 hover:bg-amber-50 hover:text-amber-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-amber-500/30 dark:hover:bg-amber-500/5 dark:hover:text-amber-400"
              >
                <BookOpen size={14} className="shrink-0" />
                <span className="truncate">{livro.nome}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
