import { Routes, Route } from "react-router-dom";
import MoviesPage from "./pages/MoviesPage";
import MoviesDetails from "./pages/MoviesDetails";

export default function App(){
  return(
    <Routes>
      <Route path="/" element={<MoviesPage />}/>
      <Route path="/movies/:id" element={<MoviesDetails />}/>
    </Routes>
  );
}