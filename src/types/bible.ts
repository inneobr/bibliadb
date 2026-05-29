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

export interface Stats {
  total_livros: number;
  total_capitulos: number;
  total_versiculos: number;
}
