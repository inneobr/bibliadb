import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/Header"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Bíblia Sagrada — Revista e Corrigida",
  description: "Leia e busque na Bíblia Sagrada — Versão Revista e Corrigida",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('theme');
                var d = t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
                document.documentElement.classList.toggle('dark', d);
                var fs = localStorage.getItem('bible-font-size');
                if (fs) document.documentElement.setAttribute('data-font-size', fs);
                var ff = localStorage.getItem('bible-font-family');
                if (ff) document.documentElement.setAttribute('data-font-family', ff);
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <a href="#main-content" className="skip-link">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="main-content" className="mx-auto px-4 py-8" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  )
}
