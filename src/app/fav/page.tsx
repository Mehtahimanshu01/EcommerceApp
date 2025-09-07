//@ts-nocheck
"use client";

import { getTheSavedItem } from "@/firedb";
import { useState, useEffect } from "react";
import fetchSavedItemData from "@/fetch";
import SearchProductCart from "@/components/SearchProductCart";

function Page() {
  const [item, setItem] = useState([]);
  const [data, setdata] = useState([]);
  const [loading, setloading] = useState(false);

  useEffect(() => {
    async function fetchArray() {
      setloading(true);
      try {
        const res = await getTheSavedItem();
        console.log(res);
        setItem(res || []);
      } catch (error) {
        console.error("Error fetching saved items:", error);
        setItem([]);
        setloading(false);
      }
    }

    fetchArray();
  }, []);

  useEffect(() => {
    async function handleSavedItemdata() {
      try {
        const promises = item.map((obj) =>
          fetchSavedItemData(obj?.productId)
        );
        const results = await Promise.all(promises);
        console.log("results", results);
        setdata(results);
      } catch (error) {
        console.error("Error fetching product data:", error);
        setdata([]);
      } finally {
        setloading(false);
      }
    }

    if (item.length > 0) {
      handleSavedItemdata();
    }
  }, [item]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-7xl">⏳ loading...</h1>
      </div>
    );
  }

  if (!loading && data.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-4xl">No saved products found 😔</h1>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center m-8">
      {data.map((elem, index) => (
        <SearchProductCart key={elem?.asin || index} props={elem} />
      ))}
    </div>
  );
}

export default Page;
