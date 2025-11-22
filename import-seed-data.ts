import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { readFileSync } from "fs";
import { cars } from "./shared/schema.js";

const connectionString = process.env.DATABASE_URL!;
const sql = neon(connectionString);
const db = drizzle(sql);

async function importSeedData() {
  try {
    console.log("📦 Reading seed data...");
    const seedData = JSON.parse(readFileSync("./data/dev-seed.json", "utf8"));

    console.log(`✅ Found ${seedData.length} car listings`);
    console.log("📥 Importing into database...");

    // Map snake_case to camelCase and add required fields
    const defaultSellerId = "seed-data-seller";
    const enrichedData = seedData.map((car: any) => ({
      id: car.id,
      sellerId: defaultSellerId,
      title: car.title,
      brand: car.brand,
      model: car.model,
      year: car.year,
      price: car.price,
      mileage: car.mileage,
      fuelType: car.fuel_type,
      transmission: car.transmission,
      owners: car.owners || 1,
      location: car.location,
      city: car.city,
      state: car.state || "Unknown",
      description: car.description || null,
      images: car.images || [],
      source: car.portal || null,
      listingSource: car.listing_source || 'ethical_ai',
      isVerified: car.verification_status === 'verified',
      isSold: false,
      isFeatured: false,
      createdAt: car.created_at ? new Date(car.created_at) : new Date()
    }));

    let imported = 0;
    let skipped = 0;

    // Import in batches of 50
    const batchSize = 50;
    for (let i = 0; i < enrichedData.length; i += batchSize) {
      const batch = enrichedData.slice(i, i + batchSize);

      try {
        await db.insert(cars).values(batch).onConflictDoNothing();
        imported += batch.length;
        console.log(`   Progress: ${imported}/${enrichedData.length} listings imported...`);
      } catch (error: any) {
        console.log(`   ⚠️ Batch ${i}-${i + batch.length} had issues: ${error.message.substring(0, 100)}`);
        skipped += batch.length;
      }
    }

    console.log(`\n✅ Import complete!`);
    console.log(`   - Imported: ${imported} listings`);
    console.log(`   - Skipped: ${skipped} listings`);

    // Verify the import
    const count = await db.select().from(cars);
    console.log(`\n📊 Total listings in database: ${count.length}`);

  } catch (error) {
    console.error("❌ Error importing data:", error);
  } finally {
    process.exit(0);
  }
}

importSeedData();
