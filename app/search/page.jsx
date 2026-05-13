"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q");

  const [products, setProducts] = useState([]);
  const [cursor, setCursor] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observer = useRef();

  // FIRST LOAD
  useEffect(() => {
    if (!query) return;

    const fetchData = async () => {
      setLoading(true);

      const res = await fetch(`/api/search?q=${query}`);
      const data = await res.json();

      setProducts(data.products || []);
      setCursor(data.nextCursor || "");
      setHasMore(!!data.nextCursor);

      setLoading(false);
    };

    fetchData();
  }, [query]);

  // LOAD MORE
  const loadMore = async () => {
    if (!cursor || loading) return;

    setLoading(true);

    const res = await fetch(`/api/search?q=${query}&cursor=${cursor}`);
    const data = await res.json();

    if (!data.products?.length) {
      setHasMore(false);
      setLoading(false);
      return;
    }

    setProducts((prev) => {
      const newProducts = [...prev, ...(data.products || [])];

      const uniqueProducts = Array.from(
        new Map(newProducts.map((item) => [item.id, item])).values(),
      );

      return uniqueProducts;
    });

    setCursor(data.nextCursor || "");
    setHasMore(!!data.nextCursor);

    setLoading(false);
  };

  // INFINITE SCROLL
  const lastProductRef = (node) => {
    if (loading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore();
      }
    });

    if (node) observer.current.observe(node);
  };

  return (
    <>
      {/* <Header /> */}
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-6">
          {/*  FIX 3: CENTER HEADING */}
          <h1 className="text-2xl md:text-3xl font-semibold text-center mt-6">
            Search results
          </h1>

          {/*  FIX 1: NEW SLIM SEARCH BAR */}
          {/* <div className="max-w-2xl mx-auto mt-6 mb-12"> */}

          <div className=" relative max-w-xl mx-auto mt-6 mb-16 px-2">
            <div className="relative border  px-5 border-gray-400 rounded-full bg-white">
              <input
                type="text"
                defaultValue={query}
                placeholder="Search"
                //  RIGHT SPACE FOR CROSS
                className="w-full pl-5 pr-10 py-2 text-sm rounded-full outline-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    window.location.href = `/search?q=${e.target.value}`;
                  }
                }}
              />

              {query && (
                <div className="relative">
                  <button
                    type="button"
                    className="absolute bottom-5 right-0 flex items-center text-gray-500 hover:text-black"
                  >
                    {/* ✕ */}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/*  FIX 2: PROPER GAP ABOVE GRID */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((item, index) => {
              // const productId = item.id?.split("/").pop();
              // ✅ FIX
              const productId = encodeURIComponent(item.id);
// 
              const card = (
                <div className="bg-white rounded-2xl border border-black p-3 sm:p-4 hover:shadow-lg transition-all duration-300 cursor-pointer">
                  {/* Image */}
                  <img
                    src={
                      item.featuredImage?.url ||
                      "https://via.placeholder.com/300"
                    }
                    alt={item.title}
                    className="w-full h-36 sm:h-44 md:h-48 object-cover rounded-md"
                  />

                  {/* Title */}
                  <h2 className="mt-3 text-sm sm:text-base font-semibold text-gray-800 line-clamp-2">
                    {item.title}
                  </h2>

                  {/* Price */}
                  <p className="text-black font-bold mt-2 text-sm sm:text-lg">
                    $ {item.priceRange?.minVariantPrice?.amount || "N/A"}
                  </p>
                </div>
              );

              // LAST PRODUCT (infinite scroll)
              if (products.length === index + 1) {
                return (
                  <div ref={lastProductRef} key={item.id}>
                    <Link href={`/product/${productId}`}>{card}</Link>
                  </div>
                );
              }

              return (
                <Link key={item.id} href={`/product/${productId}`}>
                  {card}
                </Link>
              );
            })}
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex justify-center items-center py-8">
              <p className="text-blue-500 text-sm sm:text-base animate-pulse">
                Loading Products...
              </p>
            </div>
          )}

          {/* No Products */}
          {!loading && products.length === 0 && (
            <div className="flex justify-center items-center py-16">
              <p className="text-gray-500 text-lg">
                No products found :- Check spelling or try another keyword.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
