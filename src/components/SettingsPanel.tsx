'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Settings } from 'lucide-react'

type FontSize = 'sm' | 'md' | 'lg' | 'xl'
type FontFamily = 'serif' | 'sans'

const FONT_SIZES: { key: FontSize; label: string }[] = [
  { key: 'sm', label: 'P' },
  { key: 'md', label: 'M' },
  { key: 'lg', label: 'G' },
  { key: 'xl', label: 'XG' },
]

const FONT_FAMILIES: { key: FontFamily; label: string }[] = [
  { key: 'serif', label: 'Serif' },
  { key: 'sans', label: 'Sans' },
]

export default function SettingsPanel() {
  const [open, setOpen] = useState(false)
  const [fontSize, setFontSize] = useState<FontSize>('md')
  const [fontFamily, setFontFamily] = useState<FontFamily>('serif')
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const savedSize = localStorage.getItem('bible-font-size') as FontSize | null
    const savedFamily = localStorage.getItem('bible-font-family') as FontFamily | null
    if (savedSize && ['sm', 'md', 'lg', 'xl'].includes(savedSize)) {
      setFontSize(savedSize)
      document.documentElement.setAttribute('data-font-size', savedSize)
    }
    if (savedFamily && ['serif', 'sans'].includes(savedFamily)) {
      setFontFamily(savedFamily)
      document.documentElement.setAttribute('data-font-family', savedFamily)
    }
  }, [])

  function changeFontSize(size: FontSize) {
    setFontSize(size)
    localStorage.setItem('bible-font-size', size)
    document.documentElement.setAttribute('data-font-size', size)
  }

  function changeFontFamily(family: FontFamily) {
    setFontFamily(family)
    localStorage.setItem('bible-font-family', family)
    document.documentElement.setAttribute('data-font-family', family)
  }

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
      setOpen(false)
    }
  }, [])

  function handleEscape(e: KeyboardEvent) {
    if (e.key === 'Escape') setOpen(false)
  }

  useEffect(() => {
    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open, handleClickOutside])

  return (
    <div ref={panelRef} className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-400"
        aria-label="Configurações de leitura"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <Settings size={16} />
        <span className="hidden lg:inline">Config</span>
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-2 w-56 rounded-lg border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
          role="menu"
          aria-label="Configurações"
        >
          <div className="mb-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Fonte
            </h3>
            <div className="flex gap-1">
              {FONT_FAMILIES.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => changeFontFamily(key)}
                  className={`flex-1 rounded px-2 py-1.5 text-xs transition-colors ${
                    fontFamily === key
                      ? 'bg-amber-500/15 font-medium text-amber-600 ring-1 ring-amber-500/30 dark:text-amber-400'
                      : 'text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  }`}
                  aria-pressed={fontFamily === key}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Tamanho
            </h3>
            <div className="flex gap-1">
              {FONT_SIZES.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => changeFontSize(key)}
                  className={`flex-1 rounded px-2 py-1.5 text-xs transition-colors ${
                    fontSize === key
                      ? 'bg-amber-500/15 font-medium text-amber-600 ring-1 ring-amber-500/30 dark:text-amber-400'
                      : 'text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  }`}
                  aria-pressed={fontSize === key}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
