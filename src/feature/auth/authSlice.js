import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";

const initialState ={
    sessionId: null,
    accountId : null,
    isLoggeIn: false,
    loading: false,
    error: null,

};
const API_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
export const login = createAsyncThunk(
  "auth/login",
  async (_, { rejectWithValue }) => {

  try {
    // Получаем request_token
    const tokenRes = await fetch(`${API_URL}/authentication/token/new?api_key=${API_KEY}`);
    const tokenData = await tokenRes.json();
    const requestToken = tokenData.request_token;

    if (!requestToken) throw new Error("Не удалось получить request_token");

    // Открываем окно авторизации
    const authWindow = window.open(
      `https://www.themoviedb.org/authenticate/${requestToken}`,
      "_blank",
      "width=600,height=800"
    );

    if (!authWindow) {
      throw new Error("Blocked"); // ❗ Прерываем выполнение
    }

    await new Promise((resolve)=>{
        const timer = setInterval( () => {
      if (authWindow.closed) {
        clearInterval(timer);
        resolve();
      }
    }, 500);
});
    const sessionRes = await fetch(`${API_URL}/authentication/session/new?api_key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ request_token: requestToken }),
          });

          const sessionData = await sessionRes.json();
          
          if (!sessionData.session_id) throw new Error("Не удалось создать session_id");

          // Получаем account_id
          const accountRes = await fetch(`${API_URL}/account?api_key=${API_KEY}&session_id=${sessionData.session_id}`);
          const accountData = await accountRes.json();
          return{
            sessionId:sessionData.session_id,
            accountId: accountData.id,
          };

          
        } catch (err) {
          return rejectWithValue(err.message);
        }
      }
    );

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      return initialState;
    },
  },
    extraReducers: (builder) =>{
        builder
        .addCase(login.pending, state =>{
            state.loading = true;
            state.error = null;
        })
        .addCase(login.fulfilled, (state, action)=>{
            state.loading = false;
            state.sessionId = action.payload.sessionId;
            state.accountId = action.payload.accountId;
            state.isLoggeIn = true;
        })
        .addCase(login.rejected,(state, action)=>{
            state.loading = false;
            state.error = action.payload ||"Не удалось зарегистрироваться";
        });
    },
});
export const {logout} = authSlice.actions;
export default authSlice.reducer;
