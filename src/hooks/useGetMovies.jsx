import { useEffect, useState } from "react";
import { getMovie } from "../api/topfilms";

export function useGetMovies(
  sortType = "popular",
  page = 1,
  yearRange = null,
  search = "",
  selectedGenres = []

) {
  const [movies, setMovies] = useState([]);
  const [pageInfo, setPageInfo] = useState({
    page: 1,
    total_pages: 1,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    (async () => {
      try {
        const data = await getMovie(sortType, page,yearRange, search, selectedGenres);

        if (!cancelled) {
          setMovies(data.results ?? []);
          setPageInfo({
            page: data.page,
            total_pages: data.total_pages,
          });
        }
      } catch (err) {
        console.error("Ошибка загрузки фильмов:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [sortType, page, yearRange, search, selectedGenres]);

  return { movies, loading, pageInfo };
}
