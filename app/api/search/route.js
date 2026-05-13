export async function GET(req) {
  const { searchParams } = new URL(req.url);

  // search text
  const query = searchParams.get("q") || "";

  // infinite scroll cursor
  const cursor = searchParams.get("cursor") || "";

  // if no query
  if (!query) {
    return Response.json({
      products: [],
      suggestions: [],
      nextCursor: "",
    });
  }

  
  //  SEARCH API URL
  const url = new URL(
    "https://build.anncode.com/api/v1/storefront/products/search"
  );

  // 
  url.searchParams.append("q", query);

  // match curl limit
  url.searchParams.append("limit", 8);

  // pagination cursor
  if (cursor) {
    url.searchParams.append("after", cursor);
  }

  // sorting
  url.searchParams.append("sortKey", "UPDATED_AT");

  // latest first
  url.searchParams.append("reverse", "true");

  try {
    //  API CALL
    const res = await fetch(url.toString(), {
      method: "GET",

      headers: {
        accept: "application/json",

        "X-Shop-Url": "multibuyv21.myshopify.com",

        Country: "IN",

        Language: "EN",

       Authorization:
  "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImFjYl8yNjg1NGRmMjg3ZTc0ZWRiIiwiZW1haWwiOiJhZG1pbkBhcHBjcmFmdGx5LmNvbSIsInVzZXJuYW1lIjoiYWRtaW4iLCJyb2xlIjoiYWRtaW4iLCJzaG9wVXJsIjoiaHR0cHM6Ly9hZG1pbi5hcHBjcmFmdGx5LmNvbSIsImlhdCI6MTc1NzQzOTc0NCwiYWRtaW5JZCI6IjY4YzA2MWFiMWEwYTk2Zjc4MWM5NzlkZCIsImV4cCI6MTkxNTIyNzc0NH0.d1FHvCaIbVuRSnDosLTCgjiRgOhjsKDr2OnlFYPItvQ",
      },

      cache: "no-store",
    });

    // error handling
    if (!res.ok) {
      console.error("SEARCH API ERROR:", res.status);

      return Response.json({
        products: [],
        suggestions: [],
        nextCursor: "",
      });
    }

    // response json
    const data = await res.json();

    console.log(
      "SEARCH API RESPONSE:",
      JSON.stringify(data, null, 2)
    );

    // products array
    const products = data?.data?.products || [];

    // page info
    const pageInfo = data?.data?.pageInfo;

    // next cursor
    const nextCursor = pageInfo?.hasNextPage
      ? pageInfo?.endCursor
      : "";

    //  suggestions from titles
    const suggestions = [
      ...new Set(
        products
          .map((p) => p?.title)
          .filter(Boolean)
          .map((title) => title.toLowerCase())
      ),
    ];

    // final response
    return Response.json({
      products,
      suggestions,
      nextCursor,
    });

  } catch (error) {
    console.error("SEARCH ERROR:", error);

    return Response.json({
      products: [],
      suggestions: [],
      nextCursor: "",
    });
  }
}