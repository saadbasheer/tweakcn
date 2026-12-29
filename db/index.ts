import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

// Allow build to succeed without database connection
const connectionString =
  process.env.DATABASE_URL || "postgresql://placeholder:placeholder@localhost:5432/placeholder";
const sql = neon(connectionString);
export const db = drizzle({ client: sql });
