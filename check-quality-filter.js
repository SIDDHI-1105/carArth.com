import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { cachedPortalListings } from "./shared/schema.js";

const connectionString = process.env.DATABASE_URL;
const sql = neon(connectionString);
const db = drizzle(sql);

async function checkQualityFilter() {
  try {
    console.log("🔍 Checking quality filter...\n");

    const allListings = await db.select().from(cachedPortalListings).limit(10);

    console.log(`Total sample listings: ${allListings.length}\n`);

    allListings.forEach((listing, index) => {
      console.log(`\n--- Listing ${index + 1} ---`);
      console.log(`Title: ${listing.title}`);
      console.log(`Model: ${listing.model}`);
      console.log(`City: ${listing.city}`);

      // Check filter conditions
      const hasUnknownModel = listing.model?.toLowerCase().includes('unknown');
      const hasSpamTitle = listing.title?.toLowerCase().includes('finalise the loan') ||
                           listing.title?.toLowerCase().includes('it only takes');
      const hasInvalidCity = listing.city?.toLowerCase().includes('please select') ||
                            listing.city?.toLowerCase().includes('to get the desired');

      console.log(`❌ Has "unknown" in model: ${hasUnknownModel}`);
      console.log(`❌ Has spam in title: ${hasSpamTitle}`);
      console.log(`❌ Has invalid city: ${hasInvalidCity}`);
      console.log(`✅ Would PASS filter: ${!hasUnknownModel && !hasSpamTitle && !hasInvalidCity}`);
    });

    // Count how many would pass
    const passing = allListings.filter(listing => {
      if (listing.model?.toLowerCase().includes('unknown')) return false;
      if (listing.title?.toLowerCase().includes('finalise the loan') ||
          listing.title?.toLowerCase().includes('it only takes')) return false;
      if (listing.city?.toLowerCase().includes('please select') ||
          listing.city?.toLowerCase().includes('to get the desired')) return false;
      return true;
    });

    console.log(`\n\n📊 Summary:`);
    console.log(`   Total checked: ${allListings.length}`);
    console.log(`   Would pass filter: ${passing.length}`);
    console.log(`   Would be filtered out: ${allListings.length - passing.length}`);

  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    process.exit(0);
  }
}

checkQualityFilter();
