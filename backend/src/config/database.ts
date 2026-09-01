import sql from "mssql/msnodesqlv8.js";

import { env } from "./env.js";

let pool: sql.ConnectionPool | null = null;

function getConnectionString(): string {
  const normalizedConnectionString = env.dbConnectionString
    .replace(/Trusted_Connection\s*=\s*true/gi, "Trusted_Connection=Yes")
    .replace(/TrustServerCertificate\s*=\s*true/gi, "TrustServerCertificate=Yes")
    .replace(/Encrypt\s*=\s*false/gi, "Encrypt=No");

  if (/driver=/i.test(normalizedConnectionString)) {
    return normalizedConnectionString;
  }

  return `Driver={ODBC Driver 17 for SQL Server};${normalizedConnectionString}`;
}

export async function getDbPool(): Promise<sql.ConnectionPool> {
  if (pool?.connected) {
    return pool;
  }

  pool = await sql.connect({
    connectionString: getConnectionString()
  });
  return pool;
}

export async function closeDbPool(): Promise<void> {
  if (pool) {
    await pool.close();
    pool = null;
  }
}
