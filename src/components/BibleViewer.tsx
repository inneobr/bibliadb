'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Versiculo } from '@/types/bible'

interface NavLivro {
  sigla: string
  nome: string
  totalCapitulos: number
}

interface BibleViewerProps {
  livroSigla: string
  livroNome: string
  capituloAtivo: number
  totalCapitulos: number
  versiculos: Versiculo[]
  livroAnterior: NavLivro | null
  livroProximo: NavLivro | null
}

export default function BibleViewer({
  livroSigla,
  livroNome,
  capituloAtivo,
  totalCapitulos,
  versiculos,
  livroAnterior,
  livroProximo,
}: BibleViewerProps) {
  const [selectedVerses, setSelectedVerses] = useState<Set<number>>(new Set())

  function toggleVerse(num: number) {
    setSelectedVerses((prev) => {
      const next = new Set(prev)
      if (next.has(num)) next.delete(num)
      else next.add(num)
      return next
    })
  }

  const POR_PAGINA = 12
  const paginaAtual = Math.floor((capituloAtivo - 1) / POR_PAGINA)
  const totalPaginas = Math.ceil(totalCapitulos / POR_PAGINA)
  const inicio = paginaAtual * POR_PAGINA + 1
  const fim = Math.min(inicio + POR_PAGINA - 1, totalCapitulos)
  const capitulosVisiveis = Array.from(
    { length: fim - inicio + 1 },
    (_, i) => inicio + i
  )
  const temProxima = paginaAtual + 1 < totalPaginas
  const temUltima = paginaAtual + 1 < totalPaginas

  function hrefAnterior() {
    if (capituloAtivo > 1) return `/lendo/${livroSigla}/${capituloAtivo - 1}`
    if (livroAnterior) return `/lendo/${livroAnterior.sigla}/${livroAnterior.totalCapitulos}`
    return null
  }

  function hrefProximo() {
    if (capituloAtivo < totalCapitulos) return `/lendo/${livroSigla}/${capituloAtivo + 1}`
    if (livroProximo) return `/lendo/${livroProximo.sigla}/1`
    return null
  }

  function labelAnterior() {
    if (capituloAtivo > 1) return `Capítulo ${capituloAtivo - 1}`
    if (livroAnterior) return `${livroAnterior.nome}, Capítulo ${livroAnterior.totalCapitulos}`
    return ''
  }

  function labelProximo() {
    if (capituloAtivo < totalCapitulos) return `Capítulo ${capituloAtivo + 1}`
    if (livroProximo) return `${livroProximo.nome}, Capítulo 1`
    return ''
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8 text-center">
        <Link
          href="/lendo"
          className="text-sm text-zinc-400 transition-colors hover:text-amber-500 dark:text-zinc-500 dark:hover:text-amber-400"
        >
          &larr; {livroNome}
        </Link>
        <h1 className="mt-1 text-2xl font-bold text-zinc-800 dark:text-zinc-100">
          {livroNome}, Capítulo {capituloAtivo}
        </h1>
      </div>

      <div className="space-y-4">
        {versiculos.map((v, i) => {
          const isSelected = selectedVerses.has(v.versiculo_numero)
          return (
            <p
              key={i}
              id={`v-${v.versiculo_numero}`}
              data-verse-number={v.versiculo_numero}
              onClick={() => toggleVerse(v.versiculo_numero)}
              className={`verse-text cursor-pointer rounded-lg leading-relaxed transition-all duration-150 ${
                isSelected
                  ? 'bg-amber-500/10 text-zinc-700 dark:bg-amber-500/15 dark:text-zinc-200'
                  : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  toggleVerse(v.versiculo_numero)
                }
              }}
              aria-pressed={isSelected}
              aria-label={`Versículo ${v.versiculo_numero}${isSelected ? ', selecionado' : ''}`}
            >
              <span className="mr-1 font-semibold text-amber-600 dark:text-amber-400">
                {v.versiculo_numero}-
              </span>
              {v.versiculo_texto}
            </p>
          )
        })}
      </div>

      <nav className="mt-12" aria-label="Navegação entre capítulos">
        <div className="flex flex-wrap items-center justify-center gap-1">
          {capituloAtivo > 1 && (
            <Link
              href={`/lendo/${livroSigla}/1`}
              className="flex h-7 w-7 items-center justify-center rounded text-[11px] text-zinc-400 transition-colors hover:text-amber-500 dark:text-zinc-500 dark:hover:text-amber-400 sm:h-8 sm:w-auto sm:px-2 sm:text-xs"
              aria-label="Primeiro capítulo"
            >
              <span className="hidden sm:inline">Início</span>
              <span className="sm:hidden" aria-hidden="true">&laquo;</span>
            </Link>
          )}

          {capitulosVisiveis.map((cap) => (
            <Link
              key={cap}
              href={`/lendo/${livroSigla}/${cap}`}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-xs font-medium transition-all duration-150 ${
                cap === capituloAtivo
                  ? 'bg-amber-500/15 text-amber-600 ring-1 ring-amber-500/30 dark:bg-amber-500/20 dark:text-amber-400 dark:ring-amber-500/40'
                  : 'bg-zinc-100 text-zinc-500 hover:scale-110 hover:shadow-md hover:ring-1 hover:ring-zinc-300 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-200 dark:hover:ring-zinc-600'
              }`}
              aria-current={cap === capituloAtivo ? 'page' : undefined}
              aria-label={`Capítulo ${cap}`}
            >
              {cap}
            </Link>
          ))}

          {temProxima && (
            <Link
              href={`/lendo/${livroSigla}/${fim + 1}`}
              className="flex h-7 items-center rounded px-1.5 text-[11px] text-zinc-500 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-400 sm:h-8 sm:px-2 sm:text-xs"
            >
              <span className="hidden sm:inline">Próxima</span>
              <span className="sm:hidden" aria-hidden="true">&raquo;</span>
              <span className="hidden sm:inline">&nbsp;&rarr;</span>
            </Link>
          )}

          {temUltima && (
            <Link
              href={`/lendo/${livroSigla}/${totalCapitulos}`}
              className="flex h-7 items-center rounded px-1.5 text-[11px] text-zinc-500 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-400 sm:h-8 sm:px-2 sm:text-xs"
              aria-label="Último capítulo"
            >
              <span className="hidden sm:inline">Última</span>
              <span className="sm:hidden" aria-hidden="true">&raquo;&raquo;</span>
            </Link>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-zinc-800">
          {hrefAnterior() ? (
            <Link
              href={hrefAnterior()!}
              className="flex items-center gap-1 text-sm text-zinc-500 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-400"
            >
              &larr; {labelAnterior()}
            </Link>
          ) : (
            <span />
          )}
          {hrefProximo() ? (
            <Link
              href={hrefProximo()!}
              className="flex items-center gap-1 text-sm text-zinc-500 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-400"
            >
              {labelProximo()} &rarr;
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>
    </div>
  )
}
