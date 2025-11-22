import dotenv from "dotenv";
dotenv.config();

import { storage } from "./server/storage.js";

async function debugStorage() {
  try {
    console.log("🔍 Debugging storage instance...\\n");

    console.log("Storage type:", storage.constructor.name);
    console.log("Has searchCachedPortalListings:", 'searchCachedPortalListings' in storage);
    console.log("DATABASE_URL set:", !!process.env.DATABASE_URL);

    if ('searchCachedPortalListings' in storage) {
      console.log("\\n✅ Calling searchCachedPortalListings...\\n");

      const results = await storage.searchCachedPortalListings({
        sortBy: 'price',
        sortOrder: 'asc',
        limit: 50,
        offset: 0
      });

      console.log(`Got ${results.length} results`);

      if (results.length > 0) {
        console.log("First result:", {
          brand: results[0].brand,
          model: results[0].model,
          price: results[0].price
        });
      }
    } else {
      console.log("\\n❌ searchCachedPortalListings NOT found in storage");
    }

  } catch (error) {
    console.error("❌ Error:", error);
    console.error(error.stack);
  } finally {
    process.exit(0);
  }
}

debugStorage();
