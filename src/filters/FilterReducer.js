import { mocksFilm } from "../data/mocksFilm";
const savedGenres = (() => {
  try {
     return JSON.parse(localStorage.getItem("tmdb_genres") || "null");
     } catch { 
        return null; 
     }
})();

export const initialState = {
    genres: [],
    release: [min, max],   // ← можно оставить, не мешает
    sortType: 'popular',
    selectedGenres: [],
    search: "",
};

export function filterReducer(state, action) {
    switch (action.type) {

        case 'Set_Genres': {
            return {
                ...state,
                genres: action.payload,
            };
        }

        case 'Set_Release': {
            return {
                ...state,
                release: action.payload,
            };
        }

        case 'Set_Sort': {
            return {
                ...state,
                sortType: action.payload,
            };
        }

        case "ToggleGenre": {
                return {
                    ...state,
                    selectedGenres: action.payload, // теперь массив всех выбранных id
                };
         }


        case 'Sbros_Filter': {
            // Автоматически вычисляем минимальный и максимальный год
            const years = mocksFilm.map(f => f.year);
            const min = Math.min(...years);
            const max = Math.max(...years);

            return {
                ...state,
                release: [min, max],   // ← теперь диапазон генерируется сам
                sortType: 'popular',
                selectedGenres: [],
            };
        }
        case 'Set_Search':{
            return{
                ...state,
                search: action.payload,
            };
        }

        default: {
            return state;
        }
    }
}
