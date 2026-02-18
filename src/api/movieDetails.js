const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
export function normalizeMovieDetails(movie){
    return{
        id: movie.id,
        title: movie.title,
        original_title:movie.original_title,
        year: movie.release_date ? Number(movie.release_date.slice(0,4)):null,
        rating: movie.vote_average ??  0,
        poster: movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "",
        genres: movie.genres ?? [],
        description: movie.overview ?? "",
        runtime: movie.runtime ?? null,

    };
}
export async function getMovieDetails(id) {
    const res = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=ru-RU`
    );
     if (!res.ok) {
        throw new Error("Ошибка загрузки актеров");
    }
    const data = await res.json();
    return normalizeMovieDetails(data);
    
}
export async function getMovieCredits(id) {
    const res = await fetch(
        `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=ru-RU`
    );
    if (!res.ok) {
        throw new Error("Ошибка загрузки актеров");
    }
    const data = await res.json();
    return data.cast ?? [];
}

 