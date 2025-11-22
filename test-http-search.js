async function testHttpSearch() {
  try {
    console.log("🔍 Testing HTTP search endpoint...\\n");

    const response = await fetch("http://localhost:5000/api/marketplace/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sortBy: "price",
        sortOrder: "asc",
        limit: 50
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.log(`❌ Error: ${response.status}`);
      console.log(JSON.stringify(data, null, 2));
    } else {
      console.log(`✅ Success! Got ${data.listings?.length || 0} listings`);

      if (data.listings && data.listings.length > 0) {
        console.log("\\n📋 First result:");
        console.log({
          brand: data.listings[0].brand,
          model: data.listings[0].model,
          price: data.listings[0].price,
          city: data.listings[0].city
        });
      }
    }

  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

testHttpSearch();
