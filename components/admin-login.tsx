"use client"

import { useActionState } from "react"
import Link from "next/link"
import { loginAdmin } from "@/app/actions/auth"

export function AdminLogin() {
  const [state, formAction, isPending] = useActionState(loginAdmin, null)

  return (
    <div className="mx-auto max-w-sm">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-lg border-2 border-primary bg-background px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Voltar
        </Link>
        <h1 className="neon-text text-center text-2xl font-bold uppercase tracking-widest text-primary text-balance">
          Acesso Admin
        </h1>
        <div className="w-[72px]" aria-hidden="true" />
      </div>

      <div className="neon-border rounded-xl border-2 border-primary bg-card p-6">
        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-primary">
              Senha de Administrador
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoFocus
              className="rounded-lg border-2 border-primary bg-input px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {state?.error && (
            <p className="text-xs font-bold uppercase tracking-wider text-destructive">{state.error}</p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="neon-glow-hover mt-2 w-full rounded-lg border-2 border-primary bg-background px-4 py-3 text-sm font-bold uppercase tracking-wider text-primary transition-colors hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  )
}
