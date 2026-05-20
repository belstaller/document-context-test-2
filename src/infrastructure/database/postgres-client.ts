import { Pool, QueryResult } from 'pg';

let pool: Pool | null = null;

export function getPostgresPool(): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }

  return pool;
}

export async function runQuery<T>(text: string, values: unknown[] = []): Promise<QueryResult<T>> {
  return getPostgresPool().query(text, values);
}
