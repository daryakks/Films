import { Card, CardContent, CardMedia, Typography} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useNavigate } from "react-router-dom";

import{Box, IconButton, Grid} from "@mui/material";

export default function FilmCard({ film, isFavorite, onToggleFavorite }) {
    const navigate = useNavigate();

    const handleClick = ()=>{
        navigate(`/movies/${film.id}`);
    };
    return (
        <Card 
            onClick={handleClick}
            sx={{
                width: "100%",
                maxWidth: 250,
                height: "100%",
                margin: "0 auto",
                borderRadius: 3,
                overflow: "hidden",
                cursor: "pointer",
                transition: "0.3s",
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                transform: "scale(1.03)",
                boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                },
            }}
            
        >

            <CardMedia
                component="img"
                image={film.poster}
                alt={film.title}
                sx={{
                    objectFit: "cover",
                    height:"205",
                }}
            />

            <CardContent sx={{
                    flexGrow: 1,
                    display:"flex",
                    flexDirection:"column",
                    justifyContent: "space-between",
                    textAlign: "center",
                  }}>
                <Typography variant="h6" sx={{ fontSize: 16, fontWeight: "bold" }} textAlign={"center"} >
                    {film.title}
                      
                </Typography>
                
               <Box sx={{
                position:"relative",
                 maxWidth: 250,
                  cursor: "pointer"
                  }}>
                <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 12, md: 12 }}>
                <IconButton onClick={(e) => { e.stopPropagation(); onToggleFavorite(film.id); }}>
                    {isFavorite ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
                </IconButton>


                <Typography variant="body2" color="text.secondary" textAlign={"center"} fontSize={16}>
            ⭐ {film.rating}
            </Typography>
              </Grid>
            </Box>

                
            </CardContent>
        </Card>
    );
}
