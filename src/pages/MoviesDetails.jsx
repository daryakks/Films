import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieCredits, getMovieDetails } from "../api/movieDetails";
import{Container, Grid, Typography, Box, Chip, CircularProgress, Avatar } from "@mui/material";

export default function MoviesDetails(){
    const {id} = useParams();

    const [movie, setMovie]= useState(null);
    const[cast, setCast] = useState([]);
    const[loading, setLoading]= useState(true);

    useEffect(()=>{
        if(!id ) return;
        setLoading(true);

        async function fetchData() {
            try{
                const [movieData, castData] = await Promise.all([
                    getMovieDetails(id), // публичный доступ через Bearer Token
                    getMovieCredits(id), // публичный доступ через Bearer Token
                ]);
            setMovie(movieData);
            setCast(castData);
            
        } catch(err){
            console.error("Ошибка загрузки данных:",err);
        }
        finally{
            setLoading(false);
        }
    }
        fetchData();
    },[id]);

    if(loading){
        return(
            <Box display="flex" justifyContent="center" mt={6}>
                <CircularProgress />
            </Box>
        );
    }
    if(!movie){
        return(
            <Typography align="center" mt={4}>
                Фильм не найден
            </Typography>
        );
    }
    return(
        <Container sx={{mt: 3}}>
            <Grid container spacing={4}>
                {/* Постер */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Box 
                        component="img"
                        src={movie.poster}
                        alt={movie.title}
                        sx={{ width:"100%", borderRadius: 2, boxShadow: 3}}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Typography variant="h4" fontWeight="bold">
                        {movie.title}
                    </Typography>
                    {movie.original_title &&(
                        <Typography variant="subtitle1" color="text.secondary">
                            {movie.original_title}
                        </Typography>
                    )}
                    <Typography sx={{mt:2}}>{movie.description}</Typography>
                    <Box sx={{ mt: 2,  gap:2, flexWrap:"wrap", justifyContent:"center"}}>
                        {movie.genres?.map((genre)=>(
                            <Chip key ={genre.id} label={genre.name}sx={{ mr: 1, mb: 1 }} />
                        ))}
                    </Box>
                    <Box sx={{mt:2}} fontFamily='Raleway, Arial'>
                        <Typography>Рейтинг: {movie.rating}</Typography>
                        {movie.year && <Typography>Год: {movie.year}</Typography>}
                        {movie.runtime &&(
                            <Typography>Длительность: {movie.runtime} мин</Typography>
                        )}
                    </Box>
                </Grid>
            </Grid>
            {/*Актеры*/}
            {cast.length > 0 &&(
                <Box sx={{mt:4}}>
                    <Typography variant="h5"
                     gutterBottom
                     fontWeight="bold"
                     textAlign="center"
                      >
                        Актёры
                    </Typography>

                    <Grid container spacing={4} justifyContent="center">
                        {cast.slice(0,8).map((actor)=>(
                            <Grid item xs = {6} sm={4} md={3} key ={actor.id}>
                                <Box sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        textAlign: "center",
                                        height: 200,
                                        }}
                                >
                                    <Avatar
                                        src={
                                            actor.profile_path
                                            ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                                            :""
                                        }
                                        sx={{width: 110, height: 110, margin: "0 auto", mb: 2}}
                                        />
                                        <Typography 
                                                variant="body2" 
                                                fontWeight="bold"
                                                sx={{
                                                    display: "-webkit-box",
                                                    WebkitLineClamp: 2,
                                                    WebkitBoxOrient: "vertical",
                                                    overflow: "hidden",
                                                }}>
                                            {actor.name}
                                        </Typography>
                                        <Typography 
                                            variant="caption"
                                            color="text.secondary"
                                            sx={{
                                                display: "-webkit-box",
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: "vertical",
                                                overflow: "hidden",
                                            }}>
                                            {actor.character}
                                        </Typography>
                                </Box>
                        </Grid>
                    ))}
                    </Grid>
                </Box>
            )}            

        </Container>
    );
}