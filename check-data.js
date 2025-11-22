import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { cars, cachedPortalListings } from "./shared/schema.js";

const connectionString = process.env.DATABASE_URL;
const sql = neon(connectionString);
const db = drizzle(sql);

async function checkData() {
  try {
    console.log("📊 Checking database tables...\n");

    // Check cars table
    const carsData = await db.select().from(cars).limit(5);
    console.log(`✅ Cars table: ${carsData.length} sample records`);
    if (carsData.length > 0) {
      console.log("Sample car:", {
        id: carsData[0].id,
        title: carsData[0].title,
        brand: carsData[0].brand,
        model: carsData[0].model,
        price: carsData[0].price,
        city: carsData[0].city
      });
    }

    // Check cached_portal_listings table
    const cachedData = await db.select().from(cachedPortalListings).limit(5);
    console.log(`\n✅ Cached Portal Listings table: ${cachedData.length} sample records`);
    if (cachedData.length > 0) {
      console.log("Sample listing:", {
        id: cachedData[0].id,
        portal: cachedData[0].portal,
        title: cachedData[0].title,
        brand: cachedData[0].brand,
        model: cachedData[0].model,
        price: cachedData[0].price,
        city: cachedData[0].city,
        images: cachedData[0].images?.length || 0
      });
    }

    // Get total counts
    const totalCars = await db.select().from(cars);
    const totalCached = await db.select().from(cachedPortalListings);

    console.log(`\n📈 Total counts:`);
    console.log(`   Cars: ${totalCars.length}`);
    console.log(`   Cached Listings: ${totalCached.length}`);

  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    process.exit(0);
  }
}

checkData();
