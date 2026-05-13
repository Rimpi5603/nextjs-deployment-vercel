export async function GET(req, { params }) {

  // 🔥 MOST IMPORTANT FIX
  const resolvedParams = await params;

  const rawId = resolvedParams.id;

  const id = decodeURIComponent(rawId).split("/").pop();

  const url = `https://build.anncode.com/api/v1/storefront/products/${id}`;

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: {
        accept: "application/json",
        "X-Shop-Url": "multibuyv21.myshopify.com",
        Country: "IN",
        Language: "EN",
        Authorization: `Bearer ${process.env.API_TOKEN}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const errorText = await res.text();

      return Response.json({
        success: false,
        error: errorText,
        data: null,
      });
    }

    const data = await res.json();

    return Response.json(data);

  } catch (error) {
    return Response.json({
      success: false,
      error: error.message,
      data: null,
    });
  }
}