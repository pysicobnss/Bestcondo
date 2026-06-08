"use server"

import { db } from "@/lib/db"
import { games } from "@/lib/db/schema"
import { desc, eq } from "drizzle-orm"
import { put, del } from "@vercel/blob"
import { revalidatePath } from "next/cache"
import { isAdminAuthenticated } from "@/app/actions/auth"

export async function getGames() {
  return db.select().from(games).orderBy(desc(games.createdAt))
}

export async function addGame(formData: FormData) {
  if (!(await isAdminAuthenticated())) {
    return { error: "Não autorizado." }
  }

  const name = String(formData.get("name") ?? "").trim()
  const link = String(formData.get("link") ?? "").trim()
  const description = String(formData.get("description") ?? "").trim()
  const imageUrlInput = String(formData.get("imageUrl") ?? "").trim()
  const image = formData.get("image") as File | null

  if (!name || !link) {
    return { error: "Nome e link são obrigatórios." }
  }

  let imageUrl: string | null = imageUrlInput || null

  if (image && image.size > 0) {
    const blob = await put(`game-images/${Date.now()}-${image.name}`, image, {
      access: "public",
      addRandomSuffix: true,
    })
    imageUrl = blob.url
  }

  await db.insert(games).values({ name, link, description: description || null, imageUrl })
  revalidatePath("/game-condo")
  revalidatePath("/admin")
  return { success: true }
}

export async function removeGame(id: number) {
  if (!(await isAdminAuthenticated())) {
    return { error: "Não autorizado." }
  }

  const [game] = await db.select().from(games).where(eq(games.id, id))

  if (game?.imageUrl) {
    try {
      await del(game.imageUrl)
    } catch {
      // imagem já removida ou inacessível, segue em frente
    }
  }

  await db.delete(games).where(eq(games.id, id))
  revalidatePath("/game-condo")
  revalidatePath("/admin")
  return { success: true }
}
