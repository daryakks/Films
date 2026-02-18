export function normalizeMovie(movie) {
  return {
    id: movie.id,
    title: movie.title,
    original_title: movie.original_title,
    year: movie.release_date
      ? Number(movie.release_date.slice(0, 4))
      : null,
    rating: movie.vote_average ?? 0,
    popularity: movie.popularity ?? 0,
    poster: movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "",
    genres_ids: movie.genre_ids ?? [],
    description: movie.overview ?? "",
  };
}

export async function getMovie(
  sortType = "popular",
  page = 1,
  yearRange = null,
  search = "",
  selectedGenres = []
) {
  const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

  const params = new URLSearchParams({
    api_key: API_KEY,
    language: "ru-RU",
    page: String(page),
  });

  let endpoint = "discover/movie";

  if (search && search.trim()) {
    endpoint = "search/movie";
    params.append("query", search);
  } else {
    params.append(
      "sort_by",
      sortType === "top_rated"
        ? "vote_average.desc"
        : "popularity.desc"
    );
    params.append("vote_count.gte", "10000");

    if (Array.isArray(yearRange)) {
      params.append(
        "primary_release_date.gte",
        `${yearRange[0]}-01-01`
      );
      params.append(
        "primary_release_date.lte",
        `${yearRange[1]}-12-31`
      );
    }
    if (Array.isArray(selectedGenres) && selectedGenres.length > 0) {
      params.append("with_genres", selectedGenres.join(","));
    }
  }

  const res = await fetch(
    `https://api.themoviedb.org/3/${endpoint}?${params.toString()}`
  );

  if (!res.ok) {
  const errText = await res.text();
  console.error("Ошибка API:", res.status, errText);
  throw new Error("Ошибка загрузки фильмов");
}

  const data = await res.json();

return {
  ...data,
  results: (data.results ?? []).map(normalizeMovie),
  total_pages: data.total_pages ?? 1, // ⚡ защита
};
}
