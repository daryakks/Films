import React from "react";
import { Paper, Stack, Typography, Grid, IconButton, Divider, Box } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import  SearchFilms  from "./SearchFilms";
import  SortFilter  from "./SortFilter";
import ReleaseFilter  from "./ReleaseFilter";
import  GenreFilter from "./GenreFilter";
import { setPage } from "../feature/movies/moviesSlice";

import { SORT_OPTION } from "../data/sortOptions";
import { mocksFilm } from "../data/mocksFilm";

import { useDispatch } from "react-redux";
import {
  setSearch,
  setSort,
  setRelease,
  toggleGenre,
  resetFilter
} from "../feature/movies/moviesSlice";

export default function Filter({ state }) {
  const dispatch = useDispatch();

  const { genres, release, sortType, selectedGenres, search } = state;
  const years = mocksFilm.map((f) => f.year);

  return (
    <Box sx={{ width: 320, mt: 2,}}>
      <Grid
        container
        direction="row"
        sx={{
          justifyContent: "space-around",
          alignItems: "flex-end",
        }}
      >
      <Paper
      elevation={3}
      sx={{
        width: "100%",
        maxWidth: 320,      // ← ТОЛЬКО ЗДЕСЬ
        height: "74vh",
        overflowY: "auto",
        p: 2,
        borderRadius: 2,
      }}
      >
        {/* Заголовок и кнопка сброса */}
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="h5">Фильтры</Typography>
          <IconButton onClick={() => dispatch(resetFilter())}>
            <CloseIcon />
          </IconButton>
        </Stack>

        {/* Поиск */}
        <SearchFilms
          value={search || ""}
          onChange={(value) => {
            dispatch(setSearch(value));
            dispatch(setPage(1));

          }}
        />

        <Divider sx={{ my: 4 }} />

        {/* Сортировка */}
        <SortFilter
          value={sortType || "popular"}
          options={SORT_OPTION}
          onChange={(value) =>{
             dispatch(setSort(value));
             dispatch(setPage(1));

          }}
        />

        {/* Фильтр по годам */}
        <ReleaseFilter
          value={release}
          years={years}
          onChange={(value) => {
            dispatch(setRelease(value));
            dispatch(setPage(1));
          }}
        />

        {/* Фильтр по жанрам */}

        <GenreFilter
          genres={genres || []}
          selectedGenres={selectedGenres || []}
          onToggle={(newIds) => {
            dispatch(toggleGenre(newIds)); // массив передаём целиком
            dispatch(setPage(1));
          }}
        />

      </Paper>
      </Grid>
    </Box>
  );
}
