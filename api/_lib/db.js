import pg from "pg";

const { Pool } = pg;

let pool;

function normalizeConnectionString(rawUrl) {
  const url = new URL(rawUrl);
  url.searchParams.delete("sslmode");
  return url.toString();
}

export function getPool() {
  if (!pool) {
    const rawUrl =
      process.env.SUPABASE_DATABASE_URL || process.env.supabase_postgres;

    if (!rawUrl) {
      throw new Error("Missing SUPABASE_DATABASE_URL environment variable");
    }

    const isLocal =
      rawUrl.includes("localhost") || rawUrl.includes("127.0.0.1");

    pool = new Pool({
      connectionString: normalizeConnectionString(rawUrl),
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 10000,
    });
  }

  return pool;
}
