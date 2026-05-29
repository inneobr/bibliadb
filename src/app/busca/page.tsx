'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import type { Versiculo } from '@/types/bible'

export default function BuscaPage() {
  const [termo, setTermo] = useState('')
  const [resultados, setResultados] = useState<Versiculo[]>([])
  const [loading, setLoading] = useState(false)
  const [buscou, setBuscou] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (termo.trim().length === 0) {
      setResultados([])
      setBuscou(false)
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      setBuscou(true)
      try {
        const res = await fetch(`/api/busca?q=${encodeURIComponent(termo.trim())}`)
        const data = await res.json()
        setResultados(data)
      } catch {
        setResultados([])
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [termo])

  function highlight(texto: string) {
    if (!termo.trim()) return texto
    const regex = new RegExp(`(${termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    return texto.split(regex).map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="bg-amber-200 text-zinc-800 dark:bg-amber-500/30 dark:text-zinc-100">
          {part}
        </mark>
      ) : (
        part
      )
    )
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold text-zinc-800 dark:text-zinc-100">
        Buscar na Bíblia
      </h1>

      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" size={18} />
        <input
          ref={inputRef}
          type="text"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          placeholder="Digite uma palavra para buscar na Bíblia..."
          className="w-full rounded-lg border border-zinc-300 bg-white py-3 pl-10 pr-4 text-zinc-800 placeholder-zinc-400 outline-none transition-colors focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500"
        />
      </div>

      {loading && (
        <p className="text-sm text-zinc-400 dark:text-zinc-500">Buscando...</p>
      )}

      {!loading && buscou && resultados.length === 0 && (
        <p className="text-zinc-500">
          Nenhum versículo encontrado para &ldquo;{termo}&rdquo;.
        </p>
      )}

      {!buscou && !loading && (
        <p className="text-zinc-400 dark:text-zinc-500">
          Digite uma palavra para buscar na Bíblia.
        </p>
      )}

      {resultados.length > 0 && (
        <ul className="space-y-4">
          {resultados.map((v, i) => (
            <li
              key={`${v.livro_sigla}-${v.capitulo_numero}-${v.versiculo_numero}-${i}`}
              className="rounded-lg border border-zinc-200 bg-zinc-50/50 p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700"
            >
              <Link
                href={`/lendo/${v.livro_sigla}/${v.capitulo_numero}#v-${v.versiculo_numero}`}
                className="block"
              >
                <p className="font-serif text-base leading-relaxed text-zinc-700 dark:text-zinc-200">
                  {highlight(v.versiculo_texto)}
                </p>
                <p className="mt-2 text-sm text-amber-600 dark:text-amber-400">
                  {v.livro_nome} {v.capitulo_numero}, {v.versiculo_numero}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
