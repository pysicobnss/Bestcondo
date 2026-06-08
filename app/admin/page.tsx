import { getGames } from "@/app/actions/games"
import { AdminPanel } from "@/components/admin-panel"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const games = await getGames()
  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <AdminPanel initialGames={games} />
    </main>
  )
}
