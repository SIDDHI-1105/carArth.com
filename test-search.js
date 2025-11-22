import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { cachedPortalListings } from "./shared/schema.js";

const connectionString = process.env.DATABASE_URL;
const sql = neon(connectionString);
const db = drizzle(sql);

async function testSearch() {
  try {
    console.log("🔍 Testing database search...\n");

    // Test 1: Get all listings
    const allListings = await db.select().from(cachedPortalListings).limit(5);
    console.log(`✅ Total sample listings: ${allListings.length}`);

    if (allListings.length > 0) {
      console.log("\nSample listing:");
      console.log({
        id: allListings[0].id,
        portal: allListings[0].portal,
        brand: allListings[0].brand,
        model: allListings[0].model,
        city: allListings[0].city,
        price: allListings[0].price,
        year: allListings[0].year
      });
    }

    // Test 2: Check what make/brand names exist
    const uniqueBrands = await db.selectDistinct({ brand: cachedPortalListings.brand })
      .from(cachedPortalListings)
      .limit(10);
    console.log("\n📋 Sample brands in database:");
    uniqueBrands.forEach(b => console.log(`  - ${b.brand}`));

    // Test 3: Check if column names match
    const sample = await db.select().from(cachedPortalListings).limit(1);
    if (sample.length > 0) {
      console.log("\n🔑 Available columns:");
      console.log(Object.keys(sample[0]));
    }

  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    process.exit(0);
  }
}

testSearch();
