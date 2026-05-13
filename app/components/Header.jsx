"use client";

import { useState, useEffect } from "react";
import { Search, X, ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Header({ setSearchQuery = () => {} }) {
  // ✅ FIX 1

  const [openSearch, setOpenSearch] = useState(false);
  const [query, setQuery] = useState("");

  const [results, setResults] = useState({
    suggestions: [],
    products: [],
  });

  const router = useRouter();

  // SEARCH API
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (!query) {
        setResults({ suggestions: [], products: [] });
        return;
      }

      try {
        const res = await fetch(`/api/search?q=${query}`);
        const data = await res.json();

        setResults({
          suggestions: data?.suggestions || [],
          products: data?.products || [],
        });
      } catch (err) {
        console.error("Search error:", err);
        setResults({ suggestions: [], products: [] });
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  return (
    <>
      {/* TOP BAR */}
      <div className="w-full bg-blue-500 text-white text-center py-2 text-sm">
        Welcome to our store
      </div>

      {/* NORMAL HEADER */}
      {!openSearch && (
        <header className="w-full bg-blue-900 text-white">
          <div className="max-w-7xl mx-auto h-16 px-4 flex items-center justify-between">
            {/* LEFT */}
            <Search
              onClick={() => setOpenSearch(true)}
              className="cursor-pointer w-6 h-6"
            />

            {/* CENTER */}
            <h1 className="text-xl font-semibold">My App Store</h1>

            {/* RIGHT */}
            <ShoppingCart className="w-6 h-6 cursor-pointer" />
          </div>
        </header>
      )}

      {/* SEARCH MODE */}
      {openSearch && (
        <div className="w-full bg-blue-900 relative">
          <div className="max-w-7xl mx-auto px-4 py-5">
            {/* INPUT */}
            <div className="flex items-center border border-white rounded-full px-5 py-3">
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchQuery(e.target.value); // ✅ SAFE NOW
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    router.push(`/search?q=${query}`);
                    setOpenSearch(false);
                    setSearchQuery(query);
                  }
                }}
                placeholder="Search products..."
                className="bg-transparent text-white placeholder:text-gray-300 w-full outline-none"
                autoFocus
              />

              <X
                onClick={() => {
                  setOpenSearch(false);
                  setSearchQuery("");
                  setQuery("");
                }}
                className="cursor-pointer"
              />
            </div>

            {/* DROPDOWN */}
            {query && (
              <div className="mt-4 bg-white rounded-2xl shadow-xl p-6">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* SUGGESTIONS */}
                  <div>
                    <h3 className="text-gray-500 text-sm font-semibold mb-4">
                      SUGGESTIONS
                    </h3>

                    {results?.suggestions?.map((item, i) => (
                      <p
                        key={i}
                        onClick={() => {
                          router.push(`/search?q=${item}`);
                          setOpenSearch(false);
                          setSearchQuery(item);
                        }}
                        className="text-gray-800 mb-3 cursor-pointer hover:text-blue-600"
                      >
                        {item}
                      </p>
                    ))}
                  </div>

                  {/* PRODUCTS */}
                  <div>
                    <h3 className="text-gray-500 text-sm font-semibold mb-4">
                      PRODUCTS
                    </h3>

                    {results?.products?.map((item) => {
                      const image =
                        item?.featuredImage?.url || item?.images?.[0]?.url;

                      return (
                        <div
                          key={item.id}
                          onClick={() => {
                            // const productId = item.id.split("/").pop();
                            // router.push(`/product/${productId}`);
                            // ✅ FIX: use full ID
                            router.push(
                              `/product/${encodeURIComponent(item.id)}`,
                            );

                            setOpenSearch(false);
                            setSearchQuery(query);
                          }}
                          className="flex items-center gap-3 mb-4 cursor-pointer hover:bg-gray-100 p-2 rounded-xl"
                        >
                          <img
                            src={image}
                            alt={item.title}
                            className="w-14 h-14 object-cover rounded-lg"
                          />

                          <p className="text-gray-800 font-medium">
                            {item.title}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* SEARCH ALL */}
                <div
                  onClick={() => {
                    router.push(`/search?q=${query}`);
                    setOpenSearch(false);
                    setSearchQuery(query);
                  }}
                  className="mt-6 pt-4 border-t text-blue-600 font-medium cursor-pointer hover:underline"
                >
                  Search for "{query}" →
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
