import { getProducts } from "@/lib/products";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const cursor = searchParams.get("cursor") || "";

  const data = await getProducts(cursor);

  console.log("FULL DATA:", JSON.stringify(data, null, 2));

  //  FIXED PRODUCT PATH
  const products = data?.data?.products || [];

  console.log("TOTAL PRODUCTS RECEIVED:", products.length);

  // FIXED CURSOR LOGIC
  const pageInfo = data?.data?.pageInfo;

  const nextCursor = pageInfo?.hasNextPage
    ? pageInfo?.endCursor    
    : "";

  console.log("NEXT CURSOR:", nextCursor);

  return Response.json({
    products,
    nextCursor,
  });
}