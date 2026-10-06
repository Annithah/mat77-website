import fs from "fs";
import pg from "pg";
import { db } from "../config.js";

const { Pool } = pg;
const socketDir = "/var/run/postgresql";
const useSocket = fs.existsSync(socketDir) || db.host.startsWith("/");

const shared = {
  max: 20,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 8_000,
  ssl: false as const,
};

function candidateConfigs(): pg.PoolConfig[] {
  const database = db.database || "mattt_matt77";
  if (useSocket) {
    return [
      { ...shared, host: socketDir, user: db.user || "mattt_matt77u", password: db.password || undefined, database },
      { ...shared, host: socketDir, user: "mattt_matt77u", password: db.password || undefined, database },
      { ...shared, host: socketDir, user: "mattt", database },
    ];
  }
  return [
    {
      ...shared,
      host: db.host,
      port: db.port,
      user: db.user,
      password: db.password || undefined,
      database,
      ssl: db.ssl ? { rejectUnauthorized: false } : false,
    },
  ];
}

let poolInstance: pg.Pool | undefined;
let opening: Promise<pg.Pool> | undefined;

async function getPool(): Promise<pg.Pool> {
  if (poolInstance) return poolInstance;
  if (opening) return opening;

  opening = (async () => {
    let lastError: unknown;
    for (const config of candidateConfigs()) {
      const candidate = new Pool(config);
      try {
        await candidate.query("SELECT 1");
        poolInstance = candidate;
        return candidate;
      } catch (error) {
        lastError = error;
        await candidate.end().catch(() => undefined);
      }
    }
    throw lastError instanceof Error ? lastError : new Error("Database unavailable");
  })();

  try {
    return await opening;
  } finally {
    opening = undefined;
  }
}

export async function query<T extends pg.QueryResultRow = pg.QueryResultRow>(
  text: string,
  params: unknown[] = [],
) {
  return (await getPool()).query<T>(text, params);
}

export const pool = {
  query,
  connect: async () => (await getPool()).connect(),
  end: async () => {
    if (poolInstance) await poolInstance.end();
  },
};

export async function withTransaction<T>(fn: (client: pg.PoolClient) => Promise<T>): Promise<T> {
  const client = await (await getPool()).connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
