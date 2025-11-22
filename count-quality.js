import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { cachedPortalListings } from "./shared/schema.js";

const connectionString = process.env.DATABASE_URL;
const sql = neon(connectionString);
const db = drizzle(sql);

async function countQuality() {
  try {
    console.log("📊 Counting quality of all listings...\n");

    const allListings = await db.select().from(cachedPortalListings);

    console.log(`Total listings: ${allListings.length}\n`);

    const passing = allListings.filter(listing => {
      if (listing.model?.toLowerCase().includes('unknown')) return false;
      if (listing.title?.toLowerCase().includes('finalise the loan') ||
          listing.title?.toLowerCase().includes('it only takes')) return false;
      if (listing.city?.toLowerCase().includes('please select') ||
          listing.city?.toLowerCase().includes('to get the desired')) return false;
      return true;
    });

    const failing = allListings.length - passing.length;

    console.log(`✅ Would PASS filter: ${passing.length} (${Math.round(passing.length/allListings.length*100)}%)`);
    console.log(`❌ Would FAIL filter: ${failing} (${Math.round(failing/allListings.length*100)}%)`);

    console.log(`\n📋 Fail reasons:`);
    let unknownModel = 0;
    let invalidCity = 0;
    let spamTitle = 0;

    allListings.forEach(listing => {
      if (listing.model?.toLowerCase().includes('unknown')) unknownModel++;
      if (listing.city?.toLowerCase().includes('please select') ||
          listing.city?.toLowerCase().includes('to get the desired')) invalidCity++;
      if (listing.title?.toLowerCase().includes('finalise the loan') ||
          listing.title?.toLowerCase().includes('it only takes')) spamTitle++;
    });

    console.log(`  - Unknown model: ${unknownModel}`);
    console.log(`  - Invalid city: ${invalidCity}`);
    console.log(`  - Spam title: ${spamTitle}`);

  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    process.exit(0);
  }
}

countQuality();
