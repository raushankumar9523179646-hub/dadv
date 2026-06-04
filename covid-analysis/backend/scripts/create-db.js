import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Client } = pg;

async function createDatabase() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set. Copy .env.example to .env first.");
  }

  const url = new URL(databaseUrl);
  const dbName = url.pathname.replace(/^\//, "");
  url.pathname = "/postgres";

  const client = new Client({ connectionString: url.toString() });

  try {
    await client.connect();

    const exists = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [dbName]
    );

    if (exists.rowCount === 0) {
      await client.query(`CREATE DATABASE ${dbName}`);
      console.log(`Created database "${dbName}".`);
    } else {
      console.log(`Database "${dbName}" already exists.`);
    }
  } finally {
    await client.end();
  }
}

createDatabase().catch((error) => {
  console.error("Database creation failed:", error.message);
  process.exit(1);
});
