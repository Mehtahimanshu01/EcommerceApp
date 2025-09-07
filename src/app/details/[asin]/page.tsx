//@ts-nocheck
import ProductDetail from "@/components/ProductDetail";
async function page({ params }) {
  const id = params.asin;
  const url = `https://real-time-amazon-data.p.rapidapi.com/product-details?asin=${id}&country=US`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "752e4fdb73msh9ce04147d60a81cp1c07bajsn11e1ee7f3a8b",
      "x-rapidapi-host": "real-time-amazon-data.p.rapidapi.com",
    },
  };
  let product;
  try {
    const response = await fetch(url, options);
    const result = await response.json();
    product = result?.data;
  } catch (error) {
    console.error(error);
  }
  return (
    <>
      <div>{<ProductDetail key={product?.asin} props={product} />}</div>
    </>
  );
}

export default page;
