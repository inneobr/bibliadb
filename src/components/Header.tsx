'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Cross, Search, BookOpen, Menu, X, ChevronDown, Book } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import SettingsPanel from './SettingsPanel'
import type { Livro } from '@/types/bible'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [livrosOpen, setLivrosOpen] = useState(false)
  const [livros, setLivros] = useState<Livro[]>([])
  const dropdownRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    fetch('/api/livros')
      .then((res) => res.json())
      .then((data) => setLivros(data))
      .catch(() => { })
  }, [])

  useEffect(() => {
    setLivrosOpen(false)
    setMenuOpen(false)
  }, [pathname])

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
      setLivrosOpen(false)
    }
  }, [])

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      setLivrosOpen(false)
      setMenuOpen(false)
    }
  }, [])

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleClickOutside, handleKeyDown])

  const velhoTestamento = livros.filter((l) => l.testamento === 'AT')
  const novoTestamento = livros.filter((l) => l.testamento === 'NT')

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Página inicial">
          <Cross className="text-amber-500 dark:text-amber-400" size={22} />
          <div className="flex flex-col">
            <span className="text-base font-bold leading-tight text-amber-600 dark:text-amber-400">
              Bíblia Sagrada
            </span>
            <span className="text-xs leading-tight text-zinc-400 dark:text-zinc-500">
              Revista e Corrigida
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegação principal">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-400"
            aria-current={pathname === '/' ? 'page' : undefined}
          >
            <Cross size={16} />
            Home
          </Link>

          <Link
            href="/lendo/gn/1"
            className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-400"
            aria-current={pathname.startsWith('/lendo') ? 'page' : undefined}
          >
            <Book size={16} />
            Bíblia
          </Link>

          <Link
            href="/busca"
            className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-400"
            aria-current={pathname === '/busca' ? 'page' : undefined}
          >
            <Search size={16} />
            Buscar
          </Link>

          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setLivrosOpen((prev) => !prev)}
              className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-400"
              aria-expanded={livrosOpen}
              aria-haspopup="true"
              aria-label="Livros da Bíblia"
            >
              <BookOpen size={16} />
              Livros
              <ChevronDown
                size={12}
                className={`transition-transform ${livrosOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {livrosOpen && (
              <div
                className="absolute right-0 top-full mt-2 max-h-96 w-72 overflow-y-auto rounded-lg border border-zinc-200 bg-white p-3 shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
                role="menu"
                aria-label="Selecione um livro"
              >
                {[
                  { nome: 'Velho Testamento', livros: velhoTestamento },
                  { nome: 'Novo Testamento', livros: novoTestamento },
                ].map(({ nome, livros: livrosLista }) => (
                  <div key={nome} className="mb-2 last:mb-0">
                    <h3 className="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      {nome}
                    </h3>
                    <div className="grid grid-cols-2 gap-0.5">
                      {livrosLista.map((livro) => (
                        <Link
                          key={livro.sigla}
                          href={`/lendo/${livro.sigla}/1`}
                          className="rounded px-2 py-1 text-xs text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                          role="menuitem"
                        >
                          {livro.nome}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <span className="h-4 w-px bg-zinc-200 dark:bg-zinc-700" />

          <ThemeToggle />

          <SettingsPanel />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <SettingsPanel />
          <ThemeToggle />
          <button
            className="flex items-center text-zinc-500 dark:text-zinc-400"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="flex flex-col gap-2 border-t border-zinc-200 px-4 py-3 dark:border-zinc-800 md:hidden"
          aria-label="Navegação mobile"
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 rounded px-2 py-1.5 text-sm text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-amber-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-amber-400"
            aria-current={pathname === '/' ? 'page' : undefined}
          >
            <Cross size={16} />
            Versículo do Dia
          </Link>

          <Link
            href="/lendo/gn/1"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 rounded px-2 py-1.5 text-sm text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-amber-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-amber-400"
            aria-current={pathname.startsWith('/lendo') ? 'page' : undefined}
          >
            <Book size={16} />
            Bíblia
          </Link>

          <Link
            href="/busca"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 rounded px-2 py-1.5 text-sm text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-amber-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-amber-400"
            aria-current={pathname === '/busca' ? 'page' : undefined}
          >
            <Search size={16} />
            Buscar
          </Link>

          <div className="px-2 pt-2">
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Velho Testamento
            </h3>
            <div className="ml-2 space-y-0.5">
              {velhoTestamento.map((livro) => (
                <Link
                  key={livro.sigla}
                  href={`/lendo/${livro.sigla}/1`}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded px-2 py-1 text-sm text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  {livro.nome}
                </Link>
              ))}
            </div>
          </div>

          <div className="px-2 pt-1">
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Novo Testamento
            </h3>
            <div className="ml-2 space-y-0.5">
              {novoTestamento.map((livro) => (
                <Link
                  key={livro.sigla}
                  href={`/lendo/${livro.sigla}/1`}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded px-2 py-1 text-sm text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  {livro.nome}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
