
"use client";

import { useState } from "react";
// import Header from "./components/Header";
import ProductList from "./components/ProductList";

export default function Home() {
  // search state
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="min-h-screen bg-gray-100">
      
      {/* HEADER */}
      {/* <Header setSearchQuery={setSearchQuery} /> */}

      {/* PAGE CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-6">

        <h1 className="text-3xl font-bold text-blue-900 mb-6">
          Featured products
        </h1>

        {/* PRODUCT LIST */}
        <ProductList query={searchQuery} />

      </div>
    </main>
  );
}