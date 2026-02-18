import React from "react";
import { normalizeMovie } from "../api/topfilms";

export default function useFilms({
  movies = [],
  search = "",
}) {
  return React.useMemo(() => {
    let list = movies;

    // 🔍 поиск по названию
    if (search?.trim()) {
      const q = search.toLowerCase();
      list = list.filter((m) =>
        m.title.toLowerCase().includes(q)
      );
    }

    return list;
  }, [movies, search]);
}
