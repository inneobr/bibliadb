import { getRandomVersiculo } from '@/lib/repositories'
import VerseOfTheDayClient from '@/components/VerseOfTheDayClient'

export default async function HomePage() {
  const versiculo = await getRandomVersiculo()

  if (!versiculo) {
    return (
      <p className="text-zinc-500">
        Nenhum versículo encontrado.
      </p>
    )
  }

  return <VerseOfTheDayClient versiculo={versiculo} />
}
