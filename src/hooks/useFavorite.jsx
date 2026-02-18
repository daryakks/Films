import { useState, useEffect } from "react";

const API_URL = "https://api.themoviedb.org/3";

export default function useFavorite(sessionId, accountId) {
  const [favoriteId, setFavoriteId] = useState([]);

  useEffect(() => {
    if (!sessionId || !accountId) return;

    const fetchFavorite = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/account/${accountId}/favorite/movies?api_key=${process.env.REACT_APP_TMDB_API_KEY}&session_id=${sessionId}`
        );
        const data = await res.json();
        setFavoriteId(data.results?.map((m) => m.id) || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchFavorite();
  }, [sessionId, accountId]);

  const toggleFavorite = async (movieId) => {
    if (!sessionId || !accountId) return;
    const isFav = favoriteId.includes(movieId);
    setFavoriteId((prev) =>
        isFav ? prev.filter((id) => id !== movieId) : [...prev, movieId]
      );

    try {
       const res = await fetch(
        `https://api.themoviedb.org/3/account/${accountId}/favorite?api_key=${process.env.REACT_APP_TMDB_API_KEY}&session_id=${sessionId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            media_type: "movie",
            media_id: movieId,
            favorite: !isFav,
          }),
        }
      );
      if(!res.ok){
        throw new Error("Ошибка сервера");
      }
    } catch (err) {
      setFavoriteId((prev) =>
        isFav ? prev.filter((id) => id !== movieId) : [...prev, movieId]
      );
      alert("Не удалось добавить в избранное");
    }
  };

  return { favoriteId, toggleFavorite };
}
