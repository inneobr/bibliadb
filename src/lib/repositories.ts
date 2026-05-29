import 'server-only'
import type { Livro, Capitulo, Versiculo } from '@/types/bible'

const LivrosRepository = require('../../db/livrosRep')
const CapitulosRepository = require('../../db/capitulosRep')
const VersiculosRepository = require('../../db/versiculosRep')

export async function getAllLivros(): Promise<Livro[]> {
  return LivrosRepository.getAll()
}

export async function getLivroBySigla(sigla: string): Promise<Livro | null> {
  return LivrosRepository.getBySigla(sigla)
}

export async function getCapitulosByLivroId(livroId: number): Promise<Capitulo[]> {
  return CapitulosRepository.getByLivroId(livroId)
}

export async function getCapituloByLivroAndNumero(
  livroId: number,
  numero: number
): Promise<Capitulo | null> {
  return CapitulosRepository.getByLivroAndNumero(livroId, numero)
}

export async function getVersiculosByCapituloId(
  capituloId: number
): Promise<{ numero: number; texto: string }[]> {
  return VersiculosRepository.getByCapituloId(capituloId)
}

export async function getRandomVersiculo(): Promise<Versiculo | null> {
  return VersiculosRepository.getRandom()
}

export async function searchVersiculos(termo: string): Promise<Versiculo[]> {
  return VersiculosRepository.search(termo)
}

export async function getVersiculoByReference(
  sigla: string,
  capitulo: number,
  versiculo: number
): Promise<Versiculo | null> {
  return VersiculosRepository.getByReference(sigla, capitulo, versiculo)
}
