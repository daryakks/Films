// const initialState = {
//     favoriteId: [],
//     error: null,
//     loading: false,
// };
// export default function favoriteReducer(state= initialState, action){
//     switch(action.type){
//         case 'FETCH_FAVORITE_REQUEST':
//             return{
//                 ...state,
//                 loading: true,
//                 error: null
//             };
//         case 'FETCH_FAVORITE_SUCCESS':
//             return{
//                 ...state,
//                 loading: false,
//                 favoriteId: action.payload
//             };
//         case 'FETCH_FAVORITE_FAILURE':
//             return{
//                 ...state,
//                 loading: false,
//                 error: action.payload
//             };
//         case 'TOGGLE_FAVORITE_OPTIMISTIC':
//             return{
//                 ...state,
//                 favoriteId: action.payload,
//             };
//         case 'TOGGLE_FAVORITE_FAILURE':
//             return{
//                 ...state,
//                 favoriteId: action.payload,
//                 error: 'Не удалось обновить избранное',

//             }
//         default:
//             return state;
//     }
// }