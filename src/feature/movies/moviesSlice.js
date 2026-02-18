import{createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import { getMovie } from "../../api/topfilms";


const minYear = 1900; // минимальный год
const maxYear = new Date().getFullYear(); // текущий год
const initialState = {
  movies: [],
  loading: false,
  pageInfo: { page: 1, total_pages: 1 },
  error: null,

  filters: {
    genres: [],
    release: [minYear, maxYear],   // ✅ ВСЕГДА МАССИВ
    sortType: "popular",
    selectedGenres: [],
    search: "",
  },
};
export const fetchGenres = createAsyncThunk(
    "movies/fetchGenre",
    async(_,{dispatch})=>{
        const res = await fetch(
      `https://api.themoviedb.org/3/genre/movie/list?api_key=${process.env.REACT_APP_TMDB_API_KEY}&language=ru-RU`
    );
    const data = await res.json();
    dispatch(setGenres(data.genres));
    }
);
export const fetchMovies = createAsyncThunk(
  "movies/fetchMovies",
  async ({ page, sortType, release, search, selectedGenres }) => {
    const data = await getMovie(
      sortType,
      page,
      release,
      search,
      selectedGenres
    );
    return {
      movies: data.results,
      pageInfo: { page: page, total_pages: data.total_pages },
    };
  }
);

const moviesSlice = createSlice({
    name: "movies",
    initialState,

        reducers:{
            setPage(state, action){
                state.pageInfo.page = action.payload;
               
            },
            setGenres(state, action){
                state.filters.genres = action.payload;
               
            },
            setRelease(state, action){
                state.filters.release = action.payload;
                state.pageInfo.page=1;
            },
            setSort(state, action){
                state.filters.sortType = action.payload;
                state.pageInfo.page=1;
            },
            setSearch(state,action){
                state.filters.search = action.payload;
                state.pageInfo.page=1;
            },
            toggleGenre(state, action) {
            // action.payload — массив выбранных жанров
            state.filters.selectedGenres = Array.isArray(action.payload) ? action.payload : [action.payload];
            state.pageInfo.page = 1;
            },

            resetFilter(state){
                state.filters={
                    ...state.filters,
                    release: [minYear, maxYear],
                    sortType: "popular",
                    selectedGenres: [],
                    search: "",
                };
            },
        },
        extraReducers: builder =>{
            builder
            .addCase(fetchMovies.pending,state =>{
                state.loading = true;
                state.error = null;
            })
            .addCase (fetchMovies.fulfilled, (state, action)=>{
                state.loading = false;
                state.movies = action.payload.movies;
                state.pageInfo.total_pages = action.payload.pageInfo.total_pages;
                state.pageInfo.page = action.payload.pageInfo.page;
            })
            .addCase(fetchMovies.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.error.message || "Ошибка загрузки фильмов";
            });
        },
});
export const {
    setPage,
    setGenres,
    setRelease,
    setSort,
    setSearch,
    resetFilter,
    toggleGenre
} = moviesSlice.actions;
    export default moviesSlice.reducer;
