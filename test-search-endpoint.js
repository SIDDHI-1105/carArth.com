import dotenv from "dotenv";
dotenv.config();

import { DatabaseStorage } from "./server/dbStorage.js";

async function testSearch() {
  try {
    const storage = new DatabaseStorage();

    console.log("🔍 Testing search with quality filters...\\n");

    // Test the actual search that the frontend uses
    const results = await storage.searchCachedPortalListings({
      sortBy: 'price',
      sortOrder: 'asc',
      limit: 50,
      offset: 0
    });

    console.log(`✅ Search returned ${results.length} listings`);

    if (results.length > 0) {
      console.log("\\n📋 First 3 results:");
      results.slice(0, 3).forEach((listing, i) => {
        console.log(`\\n${i + 1}. ${listing.brand} ${listing.model}`);
        console.log(`   Price: ₹${listing.price}`);
        console.log(`   City: ${listing.city}`);
        console.log(`   Year: ${listing.year}`);
        console.log(`   Portal: ${listing.portal}`);
        console.log(`   Quality Score: ${listing.qualityScore || 'N/A'}`);
      });
    } else {
      console.log("\\n❌ No results returned - this is the problem!");
    }

  } catch (error) {
    console.error("❌ Error:", error);
    console.error(error.stack);
  } finally {
    process.exit(0);
  }
}

testSearch();
