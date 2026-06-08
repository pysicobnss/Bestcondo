import { getGames } from "@/app/actions/games"
import { isAdminAuthenticated } from "@/app/actions/auth"
import { AdminPanel } from "@/components/admin-panel"
import { AdminLogin } from "@/components/admin-login"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated()

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-background px-4 py-12">
        <AdminLogin />
      </main>
    )
  }

  const games = await getGames()
  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <AdminPanel initialGames={games} />
    </main>
  )
}
