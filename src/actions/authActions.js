// const API_URL = "https://api.themoviedb.org/3";
// const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

// // Авторизация пользователя
// export const login = () => async (dispatch) => {
//   dispatch({ type: "LOGIN_REQUEST" });

//   try {
//     // Получаем request_token
//     const tokenRes = await fetch(`${API_URL}/authentication/token/new?api_key=${API_KEY}`);
//     const tokenData = await tokenRes.json();
//     const requestToken = tokenData.request_token;

//     if (!requestToken) throw new Error("Не удалось получить request_token");

//     // Открываем окно авторизации
//     const authWindow = window.open(
//       `https://www.themoviedb.org/authenticate/${requestToken}`,
//       "_blank",
//       "width=600,height=800"
//     );

//     if (!authWindow) {
//       dispatch({ type: "LOGIN_FAILURE", payload: "Popup blocked" });
//       return; // ❗ Прерываем выполнение
//     }

//     // Проверяем закрытие окна, но делаем это безопасно
//     const checkWindowClosed = setInterval(async () => {
//       if (!authWindow || authWindow.closed) {
//         clearInterval(checkWindowClosed);

//         try {
//           // Создаём session_id
//           const sessionRes = await fetch(`${API_URL}/authentication/session/new?api_key=${API_KEY}`, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ request_token: requestToken }),
//           });

//           const sessionData = await sessionRes.json();
//           const sessionId = sessionData.session_id;

//           if (!sessionId) throw new Error("Не удалось создать session_id");

//           // Получаем account_id
//           const accountRes = await fetch(`${API_URL}/account?api_key=${API_KEY}&session_id=${sessionId}`);
//           const accountData = await accountRes.json();
//           const accountId = accountData.id;

//           dispatch({
//             type: "LOGIN_SUCCESS",
//             payload: { sessionId, accountId },
//           });
//         } catch (e) {
//           dispatch({ type: "LOGIN_FAILURE", payload: e.message });
//         }
//       }
//     }, 500);
//   } catch (err) {
//     dispatch({ type: "LOGIN_FAILURE", payload: err.message });
//   }
// };

// // Выход
// export const logout = () => ({
//   type: "LOGOUT",
// });
