// const API_URL = "https://api.themoviedb.org/3";
// const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

// export const fetchFavorite = (sessionId, accountId) => async (dispatch)=>{
//     if(!sessionId || !accountId) return;
//     dispatch({type:'FETCH_FAVORITE_REQUEST'});

//     try{
//         const res = await fetch(
//           `https://api.themoviedb.org/3/account/${accountId}/favorite/movies?api_key=${process.env.REACT_APP_TMDB_API_KEY}&session_id=${sessionId}`
//         );
//         const data = await res.json();
//         dispatch({
//             type:'FETCH_FAVORITE_SUCCESS',
//             payload: data.results?.map((t)=>t.id)||[],
//         })
//     }catch(err){
//         dispatch({type:'FETCH_FAVORITE_FAILURE', payload:err})
//     }

// };
// export const toggleFavorite = (movieId, sessionId, accountId)=>async(dispatch, getState)=>{
//     if(!sessionId || !accountId) return;
//     const {favoriteId} = getState().favorite;
//     const isFav = favoriteId.includes(movieId);

//     const newFavorite = isFav
//     ? favoriteId.filter((id)=> id !== movieId)
//     : [...favoriteId,movieId];

//     dispatch({type:'TOGGLE_FAVORITE_OPTIMISTIC', payload:newFavorite});

//     try{
//         const res = await fetch(
//             `https://api.themoviedb.org/3/account/${accountId}/favorite?api_key=${process.env.REACT_APP_TMDB_API_KEY}&session_id=${sessionId}`,
        
//             {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//                 media_type: "movie",
//                 media_id: movieId,
//                 favorite: !isFav,
//             }),
//          }
//     );
//     if(!res.ok){
//         throw new Error("Ошибка сервера");
//       }
//     }catch(err){
//         dispatch({type:'TOGGLE_FAVORITE_FAILURE', payload: favoriteId});
//         alert('Не удалось добавить в избранное');
//     }
// }






