import React from 'react'
import "../css/Favourites.css"
import { useMovieContext } from '../contexts/MovieContext'
import MovieCard from '../components/MovieCard'
function Favourites() {
    const {favourites} = useMovieContext();
    if (favourites.length > 0)
         return(
        <div className='favorites'>
            <h2>Your Favourite Movies are below</h2>
            <div className='movies-grid'>
                 {favourites.map((movie) =>(
                    <MovieCard movie = {movie} key = {movie.id}/>
                    ))}
            </div>
        </div>)

        
  return (
    <>
        <div className='favorites-empty'>
            <h2>No Favourite Movies yet</h2>
            <p>add favourite Movies</p>
        </div>
    </>

  )
}

export default Favourites