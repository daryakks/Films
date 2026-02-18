import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
    favoriteId: [],
    error: null,
    loading: false,
};
const API_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

export const fetchFavorite =  createAsyncThunk(
    "favorite/fetchFavorite",
    async({sessionId, accountId}, {rejectWithValue})=>{
        if(!sessionId || !accountId) return rejectWithValue("Нет sessionId или accountId");

        try{
            const res = await fetch(
          `https://api.themoviedb.org/3/account/${accountId}/favorite/movies?api_key=${process.env.REACT_APP_TMDB_API_KEY}&session_id=${sessionId}`
        );
        if (!res.ok) {
        throw new Error("Ошибка загрузки избранного");
      }
      const data = await res.json();
      return data.results?.map((movie)=>movie.id) || [];
        }catch (err){
            return rejectWithValue(err.message);
        }
    }
);
 
   
    
       
export const toggleFavorite = createAsyncThunk(
    "favorite/toggleFavorite",
    async({
        movieId, sessionId, accountId
    },
    {getState, rejectWithValue}) =>{
        const {favoriteId} = getState().favorite;
    const isFav = favoriteId.includes(movieId);
    try{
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
      return{movieId, isFav};
    }catch(err){
        return rejectWithValue(err.message);
    }
  }
);
const favoriteSlice = createSlice({
    name:"favoriteId",
    initialState,

    reducers:{},
    extraReducers: builder =>{
        builder
        .addCase(fetchFavorite.pending, state =>{
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchFavorite.fulfilled, (state, action)=>{
            state.loading = false;
            state.favoriteId = action.payload;
            
        })
        .addCase(fetchFavorite.rejected, (state,action)=>{
            state.loading = false;
            state.error = action.error.message || "Не удалось найти избранное";
        })
        .addCase(toggleFavorite.pending, (state, action)=>{
            const {movieId} = action.meta.arg;
            if(!state.favoriteId.includes(movieId)){
                state.favoriteId.push(movieId);
            }else{
                state.favoriteId = state.favoriteId.filter(id =>id !== movieId);
            }
        })
        .addCase(toggleFavorite.rejected, (state, action)=>{
            state.error = action.payload ||"Не удалось изменить избранное";
        });
    },
});

export default favoriteSlice.reducer;
