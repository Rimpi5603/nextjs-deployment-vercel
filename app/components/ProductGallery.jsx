
"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductGallery({ images }) {

  const safeImages = images || [];

  const [active, setActive] = useState(0);

  // ✅ NO IMAGE
  if (!safeImages.length) {
    return (
      <div className="h-[650px] flex items-center justify-center bg-gray-100 rounded-3xl">
        <p className="text-gray-500">No Image Available</p>
      </div>
    );
  }

  // ✅ MAIN IMAGE
  const mainImage =
    safeImages[active]?.src ||
    safeImages[active]?.url ||
    "https://via.placeholder.com/500";

  return (
    <div className="w-full">

      {/* ✅ MAIN IMAGE SECTION */}
      <div className="bg-[#f5f5f5] rounded-3xl h-[650px] flex items-center justify-center overflow-hidden">

        <img
          src={mainImage}
          alt="product"
          className="max-h-full w-auto object-contain"
        />

      </div>

      {/* ✅ THUMBNAILS */}
      <div className="flex items-center justify-center gap-4 mt-6">

        {/* LEFT ARROW */}
        <ChevronLeft className="w-5 h-5 text-gray-400 cursor-pointer" />

        {/* THUMB IMAGES */}
        {safeImages.slice(0, 5).map((img, index) => {

          const thumb =
            img?.src ||
            img?.url ||
            "https://via.placeholder.com/100";

          return (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`w-20 h-24 rounded-2xl overflow-hidden border transition
                ${
                  active === index
                    ? "border-black"
                    : "border-gray-300"
                }
              `}
            >

              <img
                src={thumb}
                alt="thumb"
                className="w-full h-full object-cover"
              />

            </button>
          );
        })}

        {/* RIGHT ARROW */}
        <ChevronRight className="w-5 h-5 text-gray-400 cursor-pointer" />

      </div>

    </div>
  );
}

















// "use client";

// import { useState } from "react";

// export default function ProductGallery({ images }) {
//   const safeImages = images || [];

//   const [active, setActive] = useState(0);

//   if (!safeImages || safeImages.length === 0) {
//     return (
//       <div className="border rounded-xl h-[400px] flex items-center justify-center">
//         <p className="text-gray-500">No Image Available</p>
//       </div>
//     );
//   }

//   const mainImage =
//     safeImages[active]?.src ||
//     safeImages[active]?.url ||
//     "https://via.placeholder.com/500";

//   return (
//     <div>
//       {/* ✅ MAIN IMAGE */}

// <div className="bg-[#f5f5f5] rounded-3xl p-10 flex items-center justify-center h-[650px]">
//   <img
//     src={mainImage}
//     alt="product"
//     className="max-h-full w-auto object-contain size-40 "
//   />
// </div>
// {/*        
//       <div className="border rounded-xl overflow-hidden bg-gray-100">
//         <img
//           src={mainImage}
//           alt="product"
//           className="w-full h-[500px] object-contain"
//         />
//       </div>  */}

     
//       {/*  THUMBNAILS */}
//       <div className="flex gap-3 mt-4">
//         {safeImages.map((img, index) => {
//           const thumb =
//             img?.src || img?.url || "https://via.placeholder.com/100";

//           return (
//             <img
//               key={index}
//               src={thumb}
//               alt="thumb"
//               onClick={() => setActive(index)}
//               className={`w-12 h-12 object-cover rounded-lg cursor-pointer border transition ${
//                 active === index ? "border-black scale-105" : "border-gray-300"
//               }`}
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }
