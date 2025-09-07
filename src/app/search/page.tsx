//@ts-nocheck
import Header from "@/components/Header";
import SearchProductCart from "@/components/SearchProductCart";
import Link from "next/link";

async function page({ searchParams }) {
  const query = searchParams.query;
  const pageNumber = parseInt(searchParams.page || 1, 10);
  const url = `https://real-time-amazon-data.p.rapidapi.com/search?query=${query}&page=${pageNumber}&country=US`;
  const options = {
    method: "GET",
    headers: {
      'x-rapidapi-key': 'beb1e6929fmshc49f47203496c96p110048jsn0bea362e88b1',
      'x-rapidapi-host': 'real-time-amazon-data.p.rapidapi.com'
    },
  };
  let products;
  let totalpages = 10;
  try {
    const response = await fetch(url, options);
    const result = await response.json();
    console.log(result);
    products = result?.data?.products;
    console.log(products);
  } catch (error) {
    console.error(error);
  }
  return (
   
      <>
        <Header />
        <div className="flex flex-wrap justify-center m-8">
          {products?.map((elem) => {
            return <SearchProductCart key={elem.asin} props={elem} />;
          })}
        </div>
        <div className="m-4 flex justify-center">
          {pageNumber > 1 && (
            <Link
              href={`?query=${query}&page=${pageNumber - 1}`}
              className="bg-gray-600 rounded-md p-4 text-white"
            >
              Prev
            </Link>
          )}
          <span className="bg-gray-400 rounded-md p-4 ml-1 text-white">
            {pageNumber}
          </span>
          {pageNumber < totalpages && (
            <Link
              href={`?query=${query}&page=${pageNumber + 1}`}
              className="bg-gray-600 rounded-md p-4 ml-1 text-white"
            >
              Next
            </Link>
          )}
        </div>
      </>
    
  );
}

export default page;
