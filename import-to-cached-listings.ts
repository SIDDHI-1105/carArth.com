import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { readFileSync } from "fs";
import { cachedPortalListings } from "./shared/schema.js";
import { createHash } from "crypto";

const connectionString = process.env.DATABASE_URL!;
const sql = neon(connectionString);
const db = drizzle(sql);

async function importToCachedListings() {
  try {
    console.log("📦 Reading seed data...");
    const seedData = JSON.parse(readFileSync("./data/dev-seed.json", "utf8"));

    console.log(`✅ Found ${seedData.length} car listings`);
    console.log("📥 Importing into cached_portal_listings table...");

    // Transform data to match cached_portal_listings schema
    const enrichedData = seedData.map((car: any) => {
      // Create a hash for deduplication
      const hashString = `${car.portal || 'unknown'}-${car.id}`;
      const hash = createHash('md5').update(hashString).digest('hex');

      return {
        portal: car.portal || car.listing_source || 'unknown',
        externalId: car.id,
        url: car.url || `https://example.com/listing/${car.id}`,
        title: car.title,
        brand: car.brand,
        model: car.model,
        year: car.year,
        price: car.price.toString(),
        mileage: car.mileage,
        fuelType: car.fuel_type,
        transmission: car.transmission,
        owners: car.owners || 1,
        location: car.location,
        city: car.city,
        state: car.state || "Unknown",
        description: car.description || null,
        features: car.features || [],
        images: car.images || [],
        sellerType: car.seller_type || 'individual',
        verificationStatus: car.verification_status || 'unverified',
        qualityScore: 70, // Default quality score
        sourceWeight: 60, // Default source weight
        hasRealImage: (car.images && car.images.length > 0) || false,
        specValid: true,
        imageAuthenticity: 50,
        listingDate: car.created_at ? new Date(car.created_at) : new Date(),
        fetchedAt: new Date(),
        sourceMeta: {},
        hash: hash,
        origin: 'scraped',
        listingSource: car.listing_source || 'ethical_ai',
        listingScore: '65.00',
        scoreBreakdown: {},
        demandIndex: '0.5',
        completeness: '0.7'
      };
    });

    let imported = 0;
    let skipped = 0;

    // Import in batches of 50
    const batchSize = 50;
    for (let i = 0; i < enrichedData.length; i += batchSize) {
      const batch = enrichedData.slice(i, i + batchSize);

      try {
        await db.insert(cachedPortalListings).values(batch).onConflictDoNothing();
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
    const count = await db.select().from(cachedPortalListings);
    console.log(`\n📊 Total listings in cached_portal_listings: ${count.length}`);

  } catch (error) {
    console.error("❌ Error importing data:", error);
  } finally {
    process.exit(0);
  }
}

importToCachedListings();
