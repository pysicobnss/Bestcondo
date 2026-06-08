"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Zap, Headphones, Gamepad2, Server } from "lucide-react"
import { LANGS, translations, type Lang } from "@/lib/translations"

export function HomeScreen() {
  const router = useRouter()
  const [lang, setLang] = useState<Lang | null>(null)

  if (!lang) {
    return (
      <main className="relative flex min-h-screen items-center justify-center px-4">
        <div className="glow-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="neon-border relative w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center">
          <div className="mb-6 flex justify-center">
            <Zap className="size-10 text-foreground" strokeWidth={2.5} aria-hidden="true" />
          </div>
          <p className="mb-8 text-base font-bold uppercase tracking-widest text-foreground text-balance">
            {translations.pt.choose}
            <br />
            <span className="text-sm text-muted-foreground">CHOOSE YOUR LANGUAGE</span>
          </p>
          <div className="flex flex-col gap-3">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className="neon-glow-hover flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-secondary px-4 py-3 text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                <span className="text-lg" aria-hidden="true">
                  {l.flag}
                </span>
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </main>
    )
  }

  const t = translations[lang]

  const items = [
    {
      key: "support",
      icon: Headphones,
      title: t.support,
      desc: t.supportDesc,
      onClick: () => alert(`${t.inDevelopment}: ${t.support}`),
    },
    {
      key: "gameCondo",
      icon: Gamepad2,
      title: t.gameCondo,
      desc: t.gameCondoDesc,
      onClick: () => router.push(`/game-condo?lang=${lang}`),
    },
    {
      key: "privateServer",
      icon: Server,
      title: t.privateServer,
      desc: t.privateServerDesc,
      onClick: () => alert(`${t.inDevelopment}: ${t.privateServer}`),
    },
  ]

  return (
    <main className="relative flex min-h-screen flex-col items-center px-4 py-16">
      <div className="glow-bg pointer-events-none absolute inset-0" aria-hidden="true" />

      <header className="relative flex flex-col items-center text-center">
        <Zap className="mb-3 size-12 text-foreground" strokeWidth={2.5} aria-hidden="true" />
        <div className="relative px-8 py-2">
          <span className="absolute left-0 top-0 size-4 border-l-2 border-t-2 border-border" aria-hidden="true" />
          <span className="absolute right-0 top-0 size-4 border-r-2 border-t-2 border-border" aria-hidden="true" />
          <span className="absolute bottom-0 left-0 size-4 border-b-2 border-l-2 border-border" aria-hidden="true" />
          <span className="absolute bottom-0 right-0 size-4 border-b-2 border-r-2 border-border" aria-hidden="true" />
          <h1 className="text-5xl font-bold uppercase tracking-tight text-foreground text-balance sm:text-6xl">
            Best Condo
          </h1>
        </div>
        <p className="mt-4 text-lg text-muted-foreground text-pretty">{t.subtitle}</p>
      </header>

      <div className="relative mt-14 flex w-full max-w-sm flex-col items-center gap-12">
        {items.map(({ key, icon: Icon, title, desc, onClick }) => (
          <button
            key={key}
            onClick={onClick}
            className="group flex flex-col items-center text-center"
          >
            <span className="neon-glow-hover flex size-24 items-center justify-center rounded-full border border-border bg-secondary transition-colors group-hover:bg-foreground">
              <Icon className="size-10 text-foreground transition-colors group-hover:text-background" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="mt-5 text-2xl font-bold uppercase tracking-wide text-foreground">{title}</span>
            <span className="mt-2 text-sm text-muted-foreground text-pretty">{desc}</span>
          </button>
        ))}
      </div>

      <button
        onClick={() => setLang(null)}
        className="relative mt-14 text-xs uppercase tracking-wider text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        {t.adventure}
      </button>
    </main>
  )
}
