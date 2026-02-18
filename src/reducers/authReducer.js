// const initialState ={
//     sessionId: null,
//     accountId : null,
//     isLoggeIn: false,
//     loading: false,
//     error: null,

// };
// export default function authReducer(state=initialState, action){
//     switch(action.type){
//         case 'LOGIN_REQUEST':
//             return{
//                 ...state,
//                 loading: true,
//                 error: null
//             };
//         case 'LOGIN_SUCCESS':
//             return{
//                 ...state,
//                 loading: false,
//                 sessionId: action.payload.sessionId,
//                 accountId: action.payload.accountId,
//                 isLoggeIn: true
//             };
//         case 'LOGIN_FAILURE':
//             return{
//                 ...state,
//                 loading: false,
//                 error: action.payload
//             };
//         case 'LOGOUT':
//             return{
//                 ...initialState
//             };
//         default:
//             return state;
//     }
// }