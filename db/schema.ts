import { ThemeStyles } from "@/types/theme";
import { pgTable, json, timestamp, text } from "drizzle-orm/pg-core";

export const theme = pgTable("theme", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  styles: json("styles").$type<ThemeStyles>().notNull(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});
