import { 
  AppBar,
  Toolbar,
  Typography,
  Button,
} from "@mui/material";

import { useState } from "react";
import Login from "./Login";

export default function Header({}) {
  const [open, setOpen]= useState(false);
  
  return (
    <>
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h5">Фильмы</Typography>
        <Button color="inherit" variant="outlined" onClick={()=>setOpen(true)}>Войти</Button>
      </Toolbar>
    </AppBar>
    <Login open={open} onClose ={()=>setOpen(false)}/>
    </>
  );
}
