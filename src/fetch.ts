//@ts-nocheck
export default async function fetchSavedItemData(id) {
  if (!id) return null;

  const url = `https://real-time-amazon-data.p.rapidapi.com/product-details?asin=${id}&country=US`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "752e4fdb73msh9ce04147d60a81cp1c07bajsn11e1ee7f3a8b",
      "x-rapidapi-host": "real-time-amazon-data.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    const result = await response.json();
    console.log("Fetched product:", result);
    return result.data;
  } catch (error) {
    console.error("Error fetching product data:", error);
    return null;
  }
}
