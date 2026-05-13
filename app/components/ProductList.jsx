"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link"; //  UPDATED (NEW IMPORT)

export default function ProductList({ query }) {

  const [products, setProducts] = useState([]);
  const [cursor, setCursor] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);

  const fetchProducts = async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const apiUrl = query
        ? `/api/search?q=${query}&cursor=${cursor}`
        : `/api/products?cursor=${cursor}`;

      const res = await fetch(apiUrl);
      const data = await res.json();

      const newProducts =
        data?.products ||
        data?.data?.products ||
        [];

      if (newProducts.length === 0) {
        setHasMore(false);
        setLoading(false);
        return;
      }

      setProducts((prev) => {
        const all = [...prev, ...newProducts];

        const unique = Array.from(
          new Map(all.map((item) => [item.id, item])).values()
        );

        return unique;
      });

      if (data?.nextCursor && data.nextCursor !== cursor) {
        setCursor(data.nextCursor);
      } else {
        setHasMore(false);
      }

    } catch (err) {
      console.error("Fetch error:", err);
    }

    setLoading(false);
  };

  useEffect(() => {
    setProducts([]);
    setCursor("");
    setHasMore(true);
    fetchProducts();
  }, [query]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchProducts();
        }
      },
      { threshold: 1 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [cursor, loading, hasMore]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 p-4 sm:p-5 md:p-6">

      {products.map((item, index) => {

        const productId = encodeURIComponent(item.id); // 🔥 UPDATED (NO split)

        const image =
          item?.featuredImage?.url ||
          item?.image?.src ||
          item?.images?.[0]?.url ||
          item?.images?.edges?.[0]?.node?.url ||
          "https://via.placeholder.com/300";

        const price =
          item?.price ||
          item?.priceRange?.minVariantPrice?.amount ||
          item?.variants?.[0]?.price ||
          item?.variants?.edges?.[0]?.node?.price?.amount ||
          "0";

        return (
          <Link
            key={item.id || index} // 🔥 UPDATED (moved key here)
            href={`/product/${productId}`} // 🔥 UPDATED (dynamic routing)
          >
            <div className="bg-white p-3 sm:p-4 rounded-xl border overflow-hidden hover:shadow-md transition cursor-pointer"> {/* 🔥 UPDATED (cursor-pointer) */}

              <img
                src={image}
                alt={item.title || "product"}
                className="h-60 sm:h-72 md:h-80 w-full object-contain bg-gray-50 rounded transition-transform duration-300 hover:scale-105"
              />

              <h2 className="mt-2 font-semibold text-sm sm:text-base">
                {item.title || "No Title"}
              </h2>

              <p className="text-gray-700 text-sm sm:text-base">
                $ {price}
              </p>

            </div>
          </Link>
        );
      })}

      <div ref={loaderRef} className="col-span-full text-center py-4">
        {loading && <p>Loading...</p>}
        {!hasMore && <p className="text-gray-500">No more products</p>}
      </div>

    </div>
  );
}