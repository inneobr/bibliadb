'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BookOpen, RefreshCw } from 'lucide-react'
import type { Versiculo } from '@/types/bible'

export default function VerseOfTheDayClient({
  versiculo: initial,
}: {
  versiculo: Versiculo
}) {
  const [versiculo, setVersiculo] = useState<Versiculo>(initial)
  const [loading, setLoading] = useState(false)

  async function handleNovo() {
    setLoading(true)
    try {
      const res = await fetch('/api/versiculo-do-dia')
      const data = await res.json()
      setVersiculo(data)
    } catch {
      window.location.reload()
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center gap-3">
        <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
          Versículo do Dia
        </h1>
        <button
          onClick={handleNovo}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3 py-1.5 text-xs text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-amber-500 disabled:opacity-50 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-amber-400"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Novo Versículo
        </button>
      </div>

      <div className="animate-fade-in rounded-xl border border-amber-500/20 bg-amber-50/50 p-8 shadow-sm dark:bg-zinc-900/50 dark:shadow-lg">
        <p className="font-serif text-lg leading-relaxed text-zinc-700 italic dark:text-zinc-100">
          &ldquo;{versiculo.versiculo_texto}&rdquo;
        </p>
        <p className="mt-4 text-sm text-amber-600 dark:text-amber-400">
          {versiculo.livro_nome} {versiculo.capitulo_numero},{' '}
          {versiculo.versiculo_numero}
        </p>
        <Link
          href={`/lendo/${versiculo.livro_sigla}/${versiculo.capitulo_numero}`}
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-amber-500/10 px-4 py-2 text-sm text-amber-600 transition-colors hover:bg-amber-500/20 dark:text-amber-400"
        >
          <BookOpen size={16} />
          Ler Capítulo Completo
        </Link>
      </div>
    </section>
  )
}
