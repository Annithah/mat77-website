import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "./pool.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const sqlDir = path.resolve(here, "../../sql");

export async function runMigrations() {
  const files = (await fs.readdir(sqlDir))
    .filter((file) => file.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const sql = await fs.readFile(path.join(sqlDir, file), "utf8");
    console.log(`Applying ${file}`);
    await pool.query(sql);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]).includes("migrate")) {
  runMigrations()
    .then(async () => {
      console.log("Migrations complete");
      await pool.end();
    })
    .catch(async (error) => {
      console.error(error);
      await pool.end();
      process.exit(1);
    });
}
