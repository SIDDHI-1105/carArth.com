import dotenv from "dotenv";
dotenv.config();

import { neon } from "@neondatabase/serverless";

async function checkData() {
  const sql = neon(process.env.DATABASE_URL!);

  const result = await sql`SELECT COUNT(*) as count FROM cars`;
  console.log('✅ Cars in Neon database:', result[0].count);

  const sample = await sql`SELECT id, title, brand, city, price FROM cars LIMIT 5`;
  console.log('\n📊 Sample listings:');
  sample.forEach((car: any) => {
    console.log(`   - ${car.title} in ${car.city} - ₹${car.price}`);
  });

  process.exit(0);
}

checkData();
