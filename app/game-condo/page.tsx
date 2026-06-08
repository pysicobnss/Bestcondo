import Link from "next/link"
import Image from "next/image"
import { getGames } from "@/app/actions/games"
import { translations, type Lang } from "@/lib/translations"

export const dynamic = "force-dynamic"

export default async function GameCondoPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const { lang } = await searchParams
  const safeLang: Lang = (["pt", "en", "es", "ru"].includes(lang ?? "") ? lang : "pt") as Lang
  const t = translations[safeLang]
  const games = await getGames()

  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-lg border-2 border-primary bg-background px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {t.back}
          </Link>
          <h1 className="neon-text text-center text-2xl font-bold uppercase tracking-widest text-primary text-balance">
            {t.gameCondo}
          </h1>
          <Link
            href="/admin"
            className="rounded-lg border-2 border-primary bg-foreground px-4 py-2 text-xs font-bold uppercase tracking-wider text-background transition-opacity hover:opacity-80"
          >
            ADM
          </Link>
        </div>

        <p className="mb-8 text-center text-sm uppercase tracking-wider text-muted-foreground">{t.gamesTitle}</p>

        {games.length === 0 ? (
          <p className="mt-16 text-center text-sm uppercase tracking-wider text-muted-foreground">{t.noGames}</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((game) => (
              <a
                key={game.id}
                href={game.link}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-glow-hover group flex flex-col overflow-hidden rounded-xl border-2 border-primary bg-card transition-transform hover:-translate-y-1"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-secondary">
                  {game.imageUrl ? (
                    <Image
                      src={game.imageUrl || "/placeholder.svg"}
                      alt={game.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs uppercase tracking-wider text-muted-foreground">
                      {game.name}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col items-center gap-3 p-5">
                  <h2 className="text-center text-base font-bold uppercase tracking-wide text-foreground text-balance">
                    {game.name}
                  </h2>
                  <span className="mt-auto rounded-lg border-2 border-primary bg-background px-6 py-2 text-xs font-bold uppercase tracking-wider text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    {t.play}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
