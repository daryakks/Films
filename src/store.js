
import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "./feature/movies/moviesSlice";
import favoriteReducer from "./feature/favorite/favoriteSlice";
import authReducer from "./feature/auth/authSlice";

export const store = configureStore({
  reducer:{
    movies:moviesReducer,
    favorite:favoriteReducer,
    auth:authReducer,
  },
  }
);

export default store;
