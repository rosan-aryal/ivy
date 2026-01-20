import { createFileRoute } from '@tanstack/react-router'
import Hero from '~/components/hero'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <main className="h-full w-full">
      <Hero />
    </main>
  )
}
