// Runs on the server, so the TMDB token never reaches the browser.
// GET /api/movies?page=1            popular movies
// GET /api/movies?query=cats&page=1 search results

const TMDB_URL = "https://api.themoviedb.org/3";

export async function GET(request) {
  const params = new URL(request.url, "http://localhost").searchParams;
  const query = (params.get("query") || "").trim();
  const page = Number(params.get("page") || 1);

  // TMDB only serves pages 1 to 500.
  if (!Number.isInteger(page) || page < 1 || page > 500 || query.length > 200) {
    return Response.json({ error: "Invalid search or page number." }, { status: 400 });
  }

  const token = process.env.TMDB_TOKEN;
  if (!token) {
    console.error("TMDB_TOKEN is not set.");
    return Response.json({ error: "The movie service is not set up." }, { status: 500 });
  }

  const search = new URLSearchParams({ page: String(page) });
  if (query) search.set("query", query);
  const path = query ? "/search/movie" : "/movie/popular";

  try {
    const res = await fetch(`${TMDB_URL}${path}?${search}`, {
      headers: { Authorization: `Bearer ${token.trim()}` },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`TMDB returned ${res.status}`);
    const { results } = await res.json();
    return Response.json(
      { results },
      { headers: { "Cache-Control": "public, s-maxage=600" } },
    );
  } catch (err) {
    console.error("TMDB request failed:", err.message);
    return Response.json({ error: "Could not load movies." }, { status: 502 });
  }
}
