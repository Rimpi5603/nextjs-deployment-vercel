export async function getProducts(cursor = "") {

  //  UPDATED URL CREATION START

  const url = new URL(
    "https://build.anncode.com/api/v1/storefront/products"
  );

  url.searchParams.append("limit", 12);

  // cursor automatically encode ho jayega (NO BUG)
  if (cursor) {
    url.searchParams.append("after", cursor);
  }

  //  UPDATED URL CREATION END


  const res = await fetch(url.toString(), {
    method: "GET",

    headers: {
      accept: "application/json",
      "X-Shop-Url": "multibuyv21.myshopify.com",
      Country: "IN",
      // Country: "US",
      Language: "EN",
Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImFjYl8yNjg1NGRmMjg3ZTc0ZWRiIiwiZW1haWwiOiJhZG1pbkBhcHBjcmFmdGx5LmNvbSIsInVzZXJuYW1lIjoiYWRtaW4iLCJyb2xlIjoiYWRtaW4iLCJzaG9wVXJsIjoiaHR0cHM6Ly9hZG1pbi5hcHBjcmFmdGx5LmNvbSIsImlhdCI6MTc1NzQzOTc0NCwiYWRtaW5JZCI6IjY4YzA2MWFiMWEwYTk2Zjc4MWM5NzlkZCIsImV4cCI6MTkxNTIyNzc0NH0.d1FHvCaIbVuRSnDosLTCgjiRgOhjsKDr2OnlFYPItvQ",
    },

    //  optional (Next.js optimization)
    cache: "no-store", // always fresh data
  });

  //  error handling 
  if (!res.ok) {
    console.error("API ERROR:", res.status);
    return {
      products: [],
      nextCursor: "",
    };
  }

  const data = await res.json();

  return data;
}