

import React from 'react'
import { useMovieContext } from '../contexts/MovieContext'
import "../css/MovieCard.css"
function MovieCard({movie}) {
    console.log("MovieCard rendered");
    const {isFavourite, addToFavourites, removeFromFavourite} = useMovieContext()
    const favored = isFavourite(movie.id)
    console.log("fav state:", favored)
    function onFvouriteClick(e){
       e.preventDefault()
       if(favored) removeFromFavourite(movie.id)
        else addToFavourites(movie)
    }
    
  return (
   <>
    <div className='movie-card'>
        <div className='movie-poster'>
            <img src={ `https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}></img>
            <div className='movie-overlay'>
                <button className={`favourite-btn ${favored ? "active": "" }`} onClick={onFvouriteClick}>❤</button>
            </div>
        </div>
        <div className='movie-info'>
            <h3>{movie.title}</h3>
            <p>{movie.release_date?.split("-")[0]}</p>
        </div>
    </div>
   </>
  )
}

export default MovieCard