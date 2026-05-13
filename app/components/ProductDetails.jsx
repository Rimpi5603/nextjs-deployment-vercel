"use client";

import { useState } from "react";

export default function ProductDetails({ product }) {

  const [qty, setQty] = useState(1);

  // ✅ VARIANTS SAFE
  const variants =
    product?.variants?.nodes ||
    product?.variants?.edges?.map((e) => e.node) ||
    [];

  // ✅ PRICE SAFE
  const price =
    product?.priceRange?.minVariantPrice?.amount || "0";

  // ✅ CURRENCY SAFE
  const currency =
    product?.priceRange?.minVariantPrice?.currencyCode || "USD";

  return (
    <div className="space-y-7 pt-4">

      {/* ✅ BRAND */}
      <p className="text-gray-500 text-sm">
        {product?.vendor}
      </p>

      {/* ✅ TITLE */}
      <h1 className="text-3xl md:text-5xl font-semibold text-[#0A1F44] leading-tight">
        {product?.title}
      </h1>

      {/* ✅ PRICE */}
      <div>

        <p className="text-3xl font-medium text-[#0A1F44]">
          {currency} {price}
        </p>

        <p className="text-sm text-gray-500 mt-2">
          Shipping calculated at checkout.
        </p>

      </div>

      {/* ✅ SHOPIFY STYLE OPTIONS */}
      {variants.length > 0 && (

        <div className="space-y-6">

          {/* SIZE */}
          <div>

            <p className="mb-3 text-sm text-gray-600">
              Size
            </p>

            <div className="flex gap-3 flex-wrap">

              {variants.map((v, i) => {

                // ✅ SAFE SPLIT
                const parts =
                  v?.title?.split("/") || [];

                const size =
                  parts[0]?.trim() || v?.title;

                return (

                  <button
                    key={i}
                    className={`
                      px-6 py-3 rounded-full border text-sm min-w-[110px] transition
                      ${
                        i === 0
                          ? "bg-[#0A1F44] text-white border-[#0A1F44]"
                          : "border-[#0A1F44] text-[#0A1F44]"
                      }
                    `}
                  >

                    {size}

                  </button>

                );
              })}

            </div>

          </div>

          {/* COLOR */}
          <div>

            <p className="mb-3 text-sm text-gray-600">
              Color
            </p>

            <div className="flex gap-3 flex-wrap">

              {variants.slice(0, 1).map((v, i) => {

                const parts =
                  v?.title?.split("/") || [];

                const color =
                  parts[1]?.trim() || "Black";

                return (

                  <button
                    key={i}
                    className="px-6 py-3 rounded-full bg-[#0A1F44] text-white text-sm min-w-[110px]"
                  >

                    {color}

                  </button>

                );
              })}

            </div>

          </div>

        </div>

      )}

      {/* ✅ QUANTITY */}
      <div>

        <p className="mb-3 text-sm text-gray-600">
          Quantity
        </p>

        <div className="flex items-center justify-between border border-gray-300 rounded-full px-6 py-4 w-44">

          <button
            onClick={() => setQty((prev) => Math.max(1, prev - 1))}
            className="text-lg"
          >
            −
          </button>

          <span>{qty}</span>

          <button
            onClick={() => setQty((prev) => prev + 1)}
            className="text-lg"
          >
            +
          </button>

        </div>

      </div>

      {/* ✅ BUTTONS */}
      <div className="space-y-4 pt-4">

        {/* ADD TO CART */}
        <button className="w-full border border-[#0A1F44] text-[#0A1F44] py-4 rounded-full font-medium hover:bg-[#0A1F44] hover:text-white transition">

          Add to cart

        </button>

        {/* BUY NOW */}
        <button className="w-full bg-[#4C6FFF] text-white py-4 rounded-full font-medium hover:bg-[#3f5de0] transition">

          Buy it now

        </button>

      </div>

      {/* ✅ DESCRIPTION */}
      <div className="text-gray-600 leading-9 text-[17px] pt-6">

        {product?.description}

      </div>

    </div>
  );
}