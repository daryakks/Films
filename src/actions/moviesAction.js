// import { getMovie } from "../api/topfilms";

// export const fetchMovies = () => async (dispatch, getState) => {
//   dispatch({ type: "FETCH_MOVIES_REQUEST" });

//   try {
//     const { filters, page  } = getState().movies;

//       const data = await getMovie(
//       filters.sortType || "popular",
//       page || 1,
//       filters.release || [1900, new Date().getFullYear()],
//       filters.search || "",
//       filters.selectedGenres || []
// );


//     dispatch({
//       type: "FETCH_MOVIES_SUCCESS",
//       payload: {
//         movies: data.results,
//         pageInfo:{
//           page: data.page,
//           total_pages:data.total_pages,
//         },
//       },
//     });
//   } catch (err) {
//     dispatch({
//       type: "FETCH_MOVIES_FAILURE",
//       payload: err.message || "Ошибка загрузки фильмов",
//     });
//   }
// };

// export const setFilter = (filters) => ({
//   type: "Set_Filters",
//   payload: filters,
// });

// export const setPage = (page) => ({
//   type: "Set_Page",
//   payload: page,
// });
