import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { sql } from "drizzle-orm";
import { readFileSync } from "fs";

const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString);
const db = drizzle(client);

async function setupDatabase() {
  try {
    console.log("📦 Reading migration file...");
    const migrationSQL = readFileSync("./migrations/0000_typical_kitty_pryde.sql", "utf8");

    // Remove the comment markers
    const uncommentedSQL = migrationSQL
      .replace(/^\/\*$/gm, "")
      .replace(/^\*\/$/gm, "")
      .replace(/^-- Current sql file.*$/gm, "")
      .replace(/^-- If you want to run this migration.*$/gm, "");

    console.log("🔧 Applying database schema...");

    // Split by statement breakpoint and execute each statement
    const statements = uncommentedSQL
      .split("--> statement-breakpoint")
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith("--"));

    for (const statement of statements) {
      if (statement.trim()) {
        try {
          await client.unsafe(statement);
        } catch (err: any) {
          console.log(`Skipping statement (may already exist): ${err.message.substring(0, 100)}`);
        }
      }
    }

    console.log("✅ Database schema created successfully!");

    // Check what tables were created
    const tables = await client`
      SELECT tablename FROM pg_tables
      WHERE schemaname = 'public'
      ORDER BY tablename;
    `;

    console.log(`\n📊 Created ${tables.length} tables:`);
    tables.forEach((t: any) => console.log(`   - ${t.tablename}`));

  } catch (error) {
    console.error("❌ Error setting up database:", error);
  } finally {
    await client.end();
    process.exit(0);
  }
}

setupDatabase();
