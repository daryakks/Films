import { useEffect } from "react";
import { getGenres } from "../api/tmdb";

export function useGenres( dispatch){
  useEffect(() => {
    let cancelled = false;
    async function fetchGenres() {
      try{
        const genres = await getGenres();

        if(!cancelled){
          dispatch({
            type:"Set_Genres",
            payload:genres,
          });
        }
      }catch(err){
        console.error("Ошибка загрузки жанров",err);
      }
      
    }
    fetchGenres();
    return()=>{
      cancelled = true; 

    };
  },[dispatch]);
}
   