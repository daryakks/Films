const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
export async function getGenres() {
    const res = await fetch(
      `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=ru-RU`,
    );

    if (!res.ok) {
      throw new Error("Ошибка загрузки");
    }

    const data = await res.json();
    return   data.genres ?? [] ; 
}

