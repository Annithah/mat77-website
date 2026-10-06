const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");

try {
  require("dotenv").config({ path: path.join(__dirname, ".env"), override: false });
} catch {
  // Environment variables from the Node.js app are enough.
}

async function runMigrations() {
  const host = (process.env.DB_HOST || (fs.existsSync("/var/run/postgresql") ? "/var/run/postgresql" : "127.0.0.1")).trim();
  const socket = host.startsWith("/");
  const pool = new Pool({
    host,
    port: socket ? undefined : Number(process.env.DB_PORT || 5432),
    user: (process.env.DB_USER || "postgres").trim(),
    password: (process.env.DB_PASSWORD || "").trim() || undefined,
    database: (process.env.DB_NAME || "mat77").trim(),
    ssl: false,
  });

  const sqlDir = path.join(__dirname, "sql");
  const files = fs
    .readdirSync(sqlDir)
    .filter((file) => file.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const sql = fs.readFileSync(path.join(sqlDir, file), "utf8");
    try {
      await pool.query(sql);
      console.log(`OK ${file}`);
    } catch (error) {
      const message = error && error.message ? error.message : String(error);
      console.log(`CHECK ${file}: ${message}`);
    }
  }

  await pool.end();
  console.log("Migrations finished");
}

if (require.main === module) {
  runMigrations().catch((error) => {
    console.error(error && error.message ? error.message : error);
    process.exit(1);
  });
}

module.exports = { runMigrations };
