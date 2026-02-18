

export const selectMovies = (state) =>state.movies.movies;
export const selectMoviesLoading = (state) => state.movies.loading;
export const selectMoviesError = (state) => state.movies.error;
export const selectMoviesPage = (state) => state.movies.pageInfo.page;
export const selectMoviesPageInfo = (state) => state.movies.pageInfo;
export const selectMoviesFilters = (state) => state.movies.filters;