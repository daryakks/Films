// const minYear = 1900; // минимальный год
// const maxYear = new Date().getFullYear(); // текущий год
// const initialState = {
//   movies: [],
//   loading: false,
//   pageInfo: { page: 1, total_pages: 1 },
//   error: null,

//   filters: {
//     genres: [],
//     release: [minYear, maxYear],   // ✅ ВСЕГДА МАССИВ
//     sortType: "popular",
//     selectedGenres: [],
//     search: "",
//   },
// };

// export default function moviesReducer(state = initialState, action) {
//   switch (action.type) {

//     case "FETCH_MOVIES_REQUEST":
//       return { ...state, loading: true, error: null };

//     case "FETCH_MOVIES_SUCCESS":
//       return {
//         ...state,
//         loading: false,
//         movies: action.payload.movies,
//         pageInfo: {
//           page: action.payload.page,
//           total_pages: action.payload.total_pages,
//         },
//       };

//     case "FETCH_MOVIES_FAILURE":
//       return { ...state, loading: false, error: action.payload };

//     /* ===== ФИЛЬТРЫ ===== */

//     case "Set_Genres":
//       return {
//         ...state,
//         filters: {
//           ...state.filters,
//           genres: action.payload,
//         },
//       };

//     case "Set_Release":
//       return {
//         ...state,
//         filters: {
//           ...state.filters,
//           release: action.payload,
//         },
//       };

//     case "Set_Sort":
//       return {
//         ...state,
//         filters: {
//           ...state.filters,
//           sortType: action.payload,
//         },
//       };

//     case "Set_Search":
//       return {
//         ...state,
//         filters: {
//           ...state.filters,
//           search: action.payload,
//         },
//       };

//     case "ToggleGenre":
//       return {
//         ...state,
//         filters: {
//           ...state.filters,
//           selectedGenres: action.payload,
//         },
//       };

//     case "Sbros_Filter":
//       return {
//         ...state,
//         filters: {
//           ...state.filters,
//           release: [minYear, maxYear],
//           sortType: "popular",
//           selectedGenres: [],
//           search: "",
//         },
//       };

//     default:
//       return state;
//   }
// }
