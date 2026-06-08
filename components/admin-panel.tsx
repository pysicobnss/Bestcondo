"use client"

import type React from "react"

import { useState, useRef, useTransition } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { addGame, removeGame } from "@/app/actions/games"
import { logoutAdmin } from "@/app/actions/auth"
import type { Game } from "@/lib/db/schema"

export function AdminPanel({ initialGames }: { initialGames: Game[] }) {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [removingId, setRemovingId] = useState<number | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const formData = new FormData(e.currentTarget)

    startTransition(async () => {
      const result = await addGame(formData)
      if (result?.error) {
        setError(result.error)
        return
      }
      formRef.current?.reset()
      router.refresh()
    })
  }

  function handleRemove(id: number) {
    setRemovingId(id)
    startTransition(async () => {
      await removeGame(id)
      setRemovingId(null)
      router.refresh()
    })
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-lg border-2 border-primary bg-background px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Voltar
        </Link>
        <h1 className="neon-text text-center text-2xl font-bold uppercase tracking-widest text-primary text-balance">
          Game Condo Admin
        </h1>
        <form action={logoutAdmin}>
          <button
            type="submit"
            className="rounded-lg border-2 border-destructive bg-background px-4 py-2 text-xs font-bold uppercase tracking-wider text-destructive transition-colors hover:bg-destructive hover:text-primary-foreground"
          >
            Sair
          </button>
        </form>
      </div>

      <div className="neon-border rounded-xl border-2 border-primary bg-card p-6">
        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-primary">
              Nome do Jogo
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="rounded-lg border-2 border-primary bg-input px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="link" className="text-xs font-bold uppercase tracking-wider text-primary">
              Link do Jogo
            </label>
            <input
              id="link"
              name="link"
              type="url"
              required
              placeholder="https://..."
              className="rounded-lg border-2 border-primary bg-input px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="description" className="text-xs font-bold uppercase tracking-wider text-primary">
              Descrição
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              placeholder="Breve descrição do jogo..."
              className="resize-y rounded-lg border-2 border-primary bg-input px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="imageUrl" className="text-xs font-bold uppercase tracking-wider text-primary">
              Imagem por URL
            </label>
            <input
              id="imageUrl"
              name="imageUrl"
              type="url"
              placeholder="https://exemplo.com/imagem.png"
              className="rounded-lg border-2 border-primary bg-input px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="image" className="text-xs font-bold uppercase tracking-wider text-primary">
              Ou enviar arquivo de imagem
            </label>
            <input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              className="rounded-lg border-2 border-primary bg-input px-3 py-2 text-sm text-foreground outline-none file:mr-3 file:rounded file:border-0 file:bg-primary file:px-3 file:py-1 file:text-xs file:font-bold file:uppercase file:text-primary-foreground"
            />
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Se enviar um arquivo, ele terá prioridade sobre a URL.
            </p>
          </div>

          {error && <p className="text-xs font-bold uppercase tracking-wider text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={isPending}
            className="neon-glow-hover mt-2 w-full rounded-lg border-2 border-primary bg-background px-4 py-3 text-sm font-bold uppercase tracking-wider text-primary transition-colors hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Salvando..." : "Adicionar Jogo"}
          </button>
        </form>
      </div>

      <div className="mt-10 flex flex-col gap-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
          Jogos cadastrados ({initialGames.length})
        </h2>

        {initialGames.length === 0 ? (
          <p className="text-sm uppercase tracking-wider text-muted-foreground">Nenhum jogo cadastrado ainda.</p>
        ) : (
          initialGames.map((game) => (
            <div
              key={game.id}
              className="flex items-center gap-4 rounded-xl border-2 border-primary bg-card p-3"
            >
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary">
                {game.imageUrl ? (
                  <Image
                    src={game.imageUrl || "/placeholder.svg"}
                    alt={game.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[10px] uppercase text-muted-foreground">
                    Sem imagem
                  </div>
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h3 className="truncate text-sm font-bold uppercase tracking-wide text-foreground">{game.name}</h3>
                {game.description && (
                  <p className="line-clamp-2 text-xs text-muted-foreground">{game.description}</p>
                )}
                <a
                  href={game.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-xs text-primary underline-offset-2 hover:underline"
                >
                  {game.link}
                </a>
              </div>
              <button
                onClick={() => handleRemove(game.id)}
                disabled={removingId === game.id}
                className="shrink-0 rounded-lg border-2 border-destructive bg-background px-3 py-2 text-xs font-bold uppercase tracking-wider text-destructive transition-colors hover:bg-destructive hover:text-primary-foreground disabled:opacity-50"
              >
                {removingId === game.id ? "..." : "Remover"}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
