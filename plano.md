# Plano de Desenvolvimento — Bíblia Sagrada

## 1. Inicialização do Projeto Next.js

- [ ] Criar projeto Next.js com `npx create-next-app@latest .` (App Router, TypeScript, Tailwind CSS)
- [ ] Instalar dependências: `sqlite3` (já existe), `lucide-react` (ícones)
- [ ] Criar estrutura de pastas:
  ```
  src/
    app/
      page.tsx           # Index — Versículo do Dia
      busca/
        page.tsx         # Página de busca
      lendo/
        [livro]/
          [capitulo]/
            page.tsx     # Leitura de capítulo
    components/
      Header.tsx         # Logo + menu
      VerseOfTheDay.tsx  # Componente do versículo do dia
      SearchBar.tsx      # Componente de busca
      BibleViewer.tsx    # Visualizador de capítulo
    lib/
      repositories.ts    # Wrapper TS dos repositórios
    types/
      bible.ts           # Tipos TypeScript
    globals.css          # Estilos globais
  ```
- [ ] Configurar Tailwind com cores douradas e tema escuro (opcional)
- [ ] Configurar `next.config.js` para banco SQLite no servidor

## 2. Header — Logo + Menu Principal

- [ ] **Logo**: Cruz branca (`<Cross/>` do lucide-react) + "Bíblia Sagrada" em texto dourado (`text-amber-400`) + "Revista e Corrigida" em fonte menor e com menos destaque (`text-zinc-400 text-sm`)
- [ ] Cruz e título/subtítulo devem ter a **mesma altura** — usar `flex items-center` e ajustar `size` do ícone
- [x] **Menu direito**:
  - [x] "Versículo do Dia" → `/` (página inicial)
  - [x] "Bíblia" → `/lendo/gn/1` (inicia em Gênesis 1)
  - [x] "Livros" → dropdown com todos os livros agrupados por testamento, fetch via `/api/livros`
  - [x] **Dark/Light toggle** → botão com ícone Sun/Moon no canto direito
- [x] Layout responsivo: mobile com hamburger menu (livros listados inline no menu mobile)

## 3. Página Inicial — Versículo do Dia (`/`)

- [ ] Chamar `VersiculosRepository.getRandom()` no servidor (Server Component ou API Route)
- [ ] Exibir em card estilizado com fundo suave e borda dourada:
  - Texto do versículo em destaque (itálico, fonte serifada)
  - Referência abaixo (livro + capítulo + versículo)
  - Botão "Ler Capítulo Completo" → navega para `/lendo/[sigla]/[capitulo]`
- [ ] Efeito de fade-in ou animação sutil ao carregar
- [ ] Botão "Novo Versículo" que recarrega com outro aleatório (client-side fetch)

## 4. Página de Busca (`/busca`)

- [ ] Campo de input com ícone de lupa, autofoco
- [ ] Ao digitar (ou submeter), consumir `VersiculosRepository.search(termo)`
- [ ] Retornar lista de resultados (até 100):
  - Texto do versículo com termo destacado (`<mark>`)
  - Referência (livro, capítulo, versículo)
  - Link clicável → `/lendo/[sigla]/[capitulo]#v-[numero]`
- [ ] Debounce de 300ms para busca enquanto digita
- [ ] Estado vazio: "Digite uma palavra para buscar na Bíblia"
- [ ] Estado sem resultados: "Nenhum versículo encontrado para '[termo]'"

## 5. Página de Leitura (`/lendo/[livro]/[capitulo]`)

- [x] **Página de listagem de livros (`/lendo`)**:
  - Listar todos os livros (`LivrosRepository.getAll()`)
  - Agrupados por testamento (Velho / Novo)
  - Cada livro linka para `/lendo/[sigla]/1`
- [x] **Visualizador de capítulo (sem sidebar)**:
  - Título: "Livro, Capítulo X" com link de volta para `/lendo`
  - Listar todos os versículos do capítulo (`VersiculosRepository.getByCapituloId`)
  - Versículos numerados com `sup`
  - Links de âncora `#v-N` para scroll direto ao versículo
- [x] **Paginação no rodapé** (estilo sites modernos):
  - Seletor de capítulos paginado: **12 números visíveis por vez**
  - [Início] antes dos números → links para o capítulo 1
  - [Próxima →] após os números → próxima página (12 capítulos)
  - [Última] após os números → último capítulo do livro
  - Navegação anterior/próximo com setas (capítulo individual)
- [x] **Navegação sequencial entre livros**:
  - Ao chegar no último capítulo de um livro, "próximo" avança para o capítulo 1 do livro seguinte
  - Ao chegar no capítulo 1 de um livro, "anterior" volta para o último capítulo do livro anterior
  - Dados de navegação (`livroAnterior`/`livroProximo`) computados no servidor e passados ao componente

## 6. API Routes (se necessário)

Se optar por não usar Server Components, criar API Routes:
- [ ] `GET /api/versiculo-do-dia` → `getRandom()`
- [ ] `GET /api/busca?q=termo` → `search(termo)`
- [ ] `GET /api/livros` → `getAll()`
- [ ] `GET /api/livros/[sigla]/capitulos` → `getByLivroId()`
- [ ] `GET /api/livros/[sigla]/[capitulo]` → versículos do capítulo

## 7. Tipos TypeScript

```typescript
// src/types/bible.ts
export interface Livro {
  id: number;
  nome: string;
  sigla: string;
  testamento: 'AT' | 'NT' | null;
  ordem: number;
}

export interface Capitulo {
  id: number;
  livro_id: number;
  numero: number;
}

export interface Versiculo {
  versiculo_numero: number;
  versiculo_texto: string;
  capitulo_numero: number;
  livro_nome: string;
  livro_sigla: string;
  livro_testamento?: string;
}
```

## 8. Estilos e Tema

- [x] Fonte: `font-serif` para os versículos (leitura solene), `font-sans` para UI
- [x] Paleta:
  - Fundo: `zinc-950` (escuro) / `white` (claro)
  - Dourado: `amber-400` (escuro) / `amber-600` (claro)
  - Texto: `zinc-100` (escuro) / `zinc-800` (claro)
  - Detalhes: `zinc-400` (escuro) / `zinc-500` (claro)
- [x] **Dark/Light mode**: toggle com ícone Sun/Moon, persistido em `localStorage`, fallback para `prefers-color-scheme`
- [x] Implementado via `darkMode: 'class'` no Tailwind — classes `dark:` para escuro, default para claro
- [x] Script inline no `<head>` para prevenir flash de tema incorreto (inclui font-size e font-family)
- [x] Layout expansivo: `max-w-7xl` no Header, `max-w-4xl` nos versos, sem constraint fixa no `<main>` (usa todo o espaço)
- [x] **Configurações de leitura** (SettingsPanel):
  - [x] Tamanho da fonte: P (16px) / M (18px, padrão) / G (22px) / XG (28px)
  - [x] Família da fonte: Serif (Georgia, padrão) / Sans (Inter)
  - [x] Persistência via `localStorage` (`bible-font-size`, `bible-font-family`)
  - [x] Aplicado via data attributes (`data-font-size`, `data-font-family`) no `<html>` + CSS custom properties
  - [x] Classe `.verse-text` nos parágrafos de versículos respeita as variáveis CSS
  - [x] Ícone de engrenagem (`<Settings/>`) no Header ao lado do ThemeToggle
  - [x] Dropdown com seletores de fonte e tamanho (mesmo padrão do dropdown de livros)
- [x] **Seleção de versículos para estudo**:
  - [x] Clique em qualquer versículo alterna seleção (fundo âmbar suave sem borda)
  - [x] Estado `selectedVerses` armazenado como `Set<number>` (preparado para futura IA)
  - [x] Acessível via teclado (Enter/Space), `aria-pressed`, `role="button"`
- [x] **Botões de capítulo aprimorados**:
  - [x] Tamanho maior: `h-9 w-9` com `rounded-lg`
  - [x] Efeito hover card: `hover:scale-110 hover:shadow-md hover:ring-1`

## 9. Testes e Finalização

- [ ] Testar navegação entre todos os livros e capítulos
- [ ] Testar busca com termos variados
- [ ] Verificar responsividade em mobile/desktop
- [ ] Rodar `npm run build` e corrigir erros
- [ ] Verificar performance (Lighthouse)

## 10. UX Design (baseado no skill UX Designer)

### Acessibilidade (WCAG 2.1 AA)
- [x] Skip-to-content link ("Pular para o conteúdo") no layout
- [x] `lang="pt-BR"` no `<html>`
- [x] `aria-current="page"` em links de navegação ativos
- [x] `aria-expanded` em botões de dropdown/menu
- [x] `aria-label` descritivos em todos os botões e links
- [x] `aria-haspopup` no dropdown de livros
- [x] `role="menu"` e `role="menuitem"` no dropdown
- [x] `aria-controls` no botão do menu mobile
- [x] Fechamento com tecla `Escape` para dropdown e menu mobile
- [x] Fechamento ao clicar fora (click outside) no dropdown
- [x] Contraste de cor: texto zinc-200 em fundo zinc-950 (> 15:1)

### Design Responsivo (mobile-first)
- [x] Breakpoints: mobile 320px+, tablet 768px+, desktop 1024px+
- [x] Paginação adaptável: números em `h-7 w-7` no mobile, `h-8 w-8` no desktop
- [x] "Início"/"Próxima"/"Última" viram ícones (`«`, `»`, `»»`) no mobile
- [x] Dropdown de livros adaptado para mobile no hamburger menu
- [x] Sem scroll horizontal em 320px (flex-wrap na paginação)

### Design System
- [x] Paleta consistente: zinc (neutro) + amber (dourado/accent)
- [x] Tipografia: Inter (UI, sans-serif) + Georgia/Versalhes (versículos, serif)
- [x] Espaçamento: escala 8px (gap-1, gap-1.5, gap-2, gap-6, etc.)
- [x] Padrões de componentes: Links com hover states, botões com feedback visual
- [x] Animações: `fadeIn` no versículo do dia

### Arquitetura de Informação
- [x] Fluxo principal: Home → /lendo → livro → capítulo → leitura
- [x] Fluxo de busca: Home → /busca → query → resultado → leitura com âncora
- [x] Header com logo + navegação principal (consistente em todas as páginas)
- [x] Breadcrumb: "← Gênesis" no topo da página de leitura

## Observações

- Os repositórios `db/livrosRep.js`, `db/capitulosRep.js` e `db/versiculosRep.js` já estão prontos e devem ser importados via `server-only` no servidor Next.js
- O banco SQLite (`db/biblia.sqlite`) contém toda a Bíblia — não modificar sem necessidade
- Usar `import` dinâmico ou `server-only` para garantir que o banco nunca seja acessado no cliente
- **Testamento no banco**: O campo `testamento` da tabela `livros` usa `'AT'` (Antigo Testamento) e `'NT'` (Novo Testamento) — **não** usar `'Velho Testamento'` ou `'Novo Testamento'` nos filtros
