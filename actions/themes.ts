"use server";

import { db } from "@/db";
import { theme } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import cuid from "cuid";

export async function getThemes() {
  return await db.select().from(theme).orderBy(theme.createdAt);
}

export async function getTheme(themeId: string) {
  const themes = await db.select().from(theme).where(eq(theme.id, themeId));
  return themes[0] || null;
}

export async function saveTheme(themeData: { name: string; styles: any }) {
  const newTheme = await db
    .insert(theme)
    .values({
      id: cuid(),
      name: themeData.name,
      styles: themeData.styles,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .returning();

  revalidatePath("/");
  return newTheme[0];
}

// Alias for compatibility with existing hooks
export const createTheme = saveTheme;

export async function updateTheme(themeData: {
  id: string;
  name?: string;
  styles?: any;
}) {
  const updateData: any = {
    updatedAt: new Date(),
  };
  if (themeData.name) updateData.name = themeData.name;
  if (themeData.styles) updateData.styles = themeData.styles;

  const updatedTheme = await db.update(theme)
    .set(updateData)
    .where(eq(theme.id, themeData.id))
    .returning();

  revalidatePath("/");
  return updatedTheme[0];
}

export async function deleteTheme(themeId: string) {
  await db.delete(theme).where(eq(theme.id, themeId));
  revalidatePath("/");
}
