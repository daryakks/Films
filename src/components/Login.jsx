import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { login } from "../feature/auth/authSlice";

export default function Login({ open, onClose }) {
  const dispatch = useDispatch();

  const { isLoggeIn, loading } = useSelector((state) => state.auth);

  const handleLogin = () => {
    dispatch(login());
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Войти</DialogTitle>

      <DialogContent>
        <DialogContentText>
          {isLoggeIn
            ? "Вы уже вошли в систему"
            : "Нажмите «Войти» для авторизации через TMDB"}
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={handleLogin}
          disabled={isLoggeIn || loading}
        >
          {isLoggeIn
            ? "Вы уже вошли"
            : loading
            ? "Вход..."
            : "Войти"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
