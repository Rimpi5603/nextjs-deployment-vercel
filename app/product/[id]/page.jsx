import ProductGallery from "@/app/components/ProductGallery";
import ProductDetails from "@/app/components/ProductDetails";

async function getProduct(id) {
  const res = await fetch(`http://localhost:3000/api/product/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;

  return res.json();
}

export default async function ProductPage({ params }) {
  const { id } = await params;

  const product = await getProduct(id);

  const data = product?.data?.product || product?.product || product;

  if (!data) {
    return <div className="p-10 text-center">Product Not Found</div>;
  }

  const images =
    data?.images?.nodes ||
    data?.images?.edges?.map((e) => e.node) ||
    [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      
      {/* MAIN LAYOUT */}
      <div className="grid md:grid-cols-2 gap-14 items-start">

        {/* LEFT */}
        <ProductGallery images={images} />

        {/* RIGHT */}
        <ProductDetails product={data} />

      </div>
    </div>
  );
}

















// import ProductGallery from "@/app/components/ProductGallery";
// import ProductDetails from "@/app/components/ProductDetails";

// async function getProduct(id) {
//   const res = await fetch(`http://localhost:3000/api/product/${id}`, {
//     cache: "no-store",
//   });

//   if (!res.ok) return null;

//   return res.json();
// }

// export default async function ProductPage({ params }) {
//   // ✅ UPDATED: params ko await kiya
//   const { id } = await params;

//   // ✅ DEBUG (optional)
//   console.log("Product ID:", id);

//   const product = await getProduct(id);

//   // ✅ UPDATED: Clean + safe data extraction
//   const data = product?.data?.product || product?.product || product;

//   // ✅ UPDATED: Proper null check
//   if (!data) {
//     return <div className="p-10 text-center">Product Not Found</div>;
//   }

//   // ✅ UPDATED: Handle BOTH nodes & edges structure
//   const images =
//     data?.images?.nodes || data?.images?.edges?.map((e) => e.node) || [];

//   return (
//     <div className="pt-24">
//       {" "}
//       {/* ✅ THIS FIX */}
//       <div className="max-w-7xl mx-auto px-4 py-10 mt-24 bg-amber-600">
//         <div className="grid md:grid-cols-2 gap-10">
//           {/* LEFT SIDE - IMAGES */}
//           <ProductGallery images={images} />

//           {/* RIGHT SIDE - DETAILS */}
//           <ProductDetails product={data} />
//         </div>
//       </div>
//     </div>
//   );
// }
