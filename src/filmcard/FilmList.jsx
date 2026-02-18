import { Grid } from "@mui/material";
import FilmCard from "./FilmCard";

export default function FilmList({ films = [], favoriteId = [], onToggleFavorite }) {
  return (
   <Grid container spacing={4} mt={2} m={1}>
  {films.map((film) => (
    <Grid item xs={6} sm={4} md={3} key={film.id}>
      <FilmCard
        film={film}
        isFavorite={favoriteId.includes(film.id)}
        onToggleFavorite={onToggleFavorite}
      />
    </Grid>
  ))}
</Grid>
  );
}
