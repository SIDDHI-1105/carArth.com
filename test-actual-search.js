import dotenv from "dotenv";
dotenv.config();

import { DatabaseStorage } from "./server/dbStorage.js";

async function testActualSearch() {
  try {
    const storage = new DatabaseStorage();

    console.log("🔍 Testing actual search method...\n");

    // Test 1: Search with no filters (like the frontend does initially)
    console.log("Test 1: No filters");
    const results1 = await storage.searchCachedPortalListings({
      sortBy: 'price',
      sortOrder: 'asc',
      limit: 50,
      offset: 0
    });
    console.log(`✅ Found ${results1.length} listings`);

    if (results1.length > 0) {
      console.log("Sample result:");
      console.log({
        brand: results1[0].brand,
        model: results1[0].model,
        city: results1[0].city,
        price: results1[0].price
      });
    }

    // Test 2: Search with make filter
    console.log("\nTest 2: With make='Maruti Suzuki'");
    const results2 = await storage.searchCachedPortalListings({
      make: 'Maruti Suzuki',
      sortBy: 'price',
      sortOrder: 'asc',
      limit: 50,
      offset: 0
    });
    console.log(`✅ Found ${results2.length} listings`);

    // Test 3: Search with make='Kia'
    console.log("\nTest 3: With make='Kia'");
    const results3 = await storage.searchCachedPortalListings({
      make: 'Kia',
      sortBy: 'price',
      sortOrder: 'asc',
      limit: 50,
      offset: 0
    });
    console.log(`✅ Found ${results3.length} listings`);

    if (results3.length > 0) {
      console.log("Sample result:");
      console.log({
        brand: results3[0].brand,
        model: results3[0].model,
        city: results3[0].city,
        price: results3[0].price
      });
    }

  } catch (error) {
    console.error("❌ Error:", error);
    console.error(error.stack);
  } finally {
    process.exit(0);
  }
}

testActualSearch();
