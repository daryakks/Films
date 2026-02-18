import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchMovies, fetchGenres, setPage } from "../feature/movies/moviesSlice";
import { fetchFavorite, toggleFavorite } from "../feature/favorite/favoriteSlice";

import Header from "../components/Header";
import Filter from "../filters/Filter";
import FilmList from "../filmcard/FilmList";


import {
  Grid,
  Box,
  CircularProgress,
  Typography,
  Pagination,
} from "@mui/material";
import{
  selectMovies,
  selectMoviesLoading,
  selectMoviesError,
  selectMoviesPage,
  selectMoviesPageInfo,
  selectMoviesFilters,
} from "../storeSelect/movies/moviesSelector";
import {selectFavoriteId} from "../storeSelect/favorite/favoriteSelector";
import {selectSessionId, selectAccountId} from "../storeSelect/auth/authSelector";

export default function MoviesPage() {
  const dispatch = useDispatch();

  const movies = useSelector(selectMovies);
  const loading = useSelector(selectMoviesLoading);
  const error = useSelector(selectMoviesError);
  const page = useSelector(selectMoviesPage);
  const pageInfo = useSelector(selectMoviesPageInfo);
  const filters = useSelector(selectMoviesFilters);
  

  const  favoriteId = useSelector(selectFavoriteId);
  const sessionId = useSelector(selectSessionId);
   const  accountId = useSelector(selectAccountId);
   const { release, sortType, selectedGenres, search } = filters;


  // Загрузка фильмов
  useEffect(() => {
  dispatch(fetchMovies({
    page,
    sortType,
    release,
    search,
    selectedGenres,
  }));
}, [dispatch, page, sortType, release, search, selectedGenres]);

  // Загрузка избранного
  useEffect(() => {
    if (sessionId && accountId) {
      dispatch(fetchFavorite({sessionId, accountId}));
      
    }
  }, [dispatch, sessionId, accountId]);
  useEffect(() => {
  dispatch(fetchGenres());
}, [dispatch]);
useEffect(() => {
  window.scrollTo({ top: 0, behavior: "smooth" });
}, [page]);



 

  return (
    <>
      <Header />

    <Box
  sx={{
    display: "flex",
    gap: 3,
    alignItems: "flex-start",
    px: 2,
  }}
>
  {/* ЛЕВАЯ КОЛОНКА — ФИЛЬТРЫ */}
  <Box
  sx={{
    width: 300,
    flexShrink: 0,
    position: "sticky",
    top: 80,          // отступ от хедера
    alignSelf: "flex-start",
    height: "fit-content",
  }}
>
    <Filter state={filters} />

    {pageInfo?.total_pages > 1 && (
      <Pagination
        page={page}
        count={Math.min(pageInfo.total_pages, 500)}
        onChange={(e, p) => dispatch(setPage(p))}
        sx={{ mt: 2 }}
      />
    )}
  </Box>

  {/* ПРАВАЯ КОЛОНКА — ФИЛЬМЫ */}
  <Box sx={{ flexGrow: 1 }}>
    {loading && (
      <Box display="flex" justifyContent="center">
        <CircularProgress />
      </Box>
    )}

    {error && (
      <Typography color="error">
        Ошибка загрузки фильмов
      </Typography>
    )}

    <FilmList
      films={movies}
      favoriteId={favoriteId}
      onToggleFavorite={(id) => {
        if (!sessionId || !accountId) return;
        dispatch(
          toggleFavorite({
            movieId: id,
            sessionId,
            accountId,
          })
        );
      }}
    />
  </Box>
</Box>
</>

         
  );
}
