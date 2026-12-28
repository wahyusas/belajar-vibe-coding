import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;

export const pool = databaseUrl ? mysql.createPool({ uri: databaseUrl }) : null;

export const db = pool ? drizzle(pool, { schema, mode: "default" }) : null;

/** Checks MySQL connectivity safely without throwing if unconfigured or offline. */
export async function checkDatabaseConnection(): Promise<{
  connected: boolean;
  error?: string;
}> {
  if (!pool) {
    return {
      connected: false,
      error: "DATABASE_URL is not configured",
    };
  }

  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    return { connected: true };
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : "Unknown database error",
    };
  }
}
