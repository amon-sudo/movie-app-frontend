import { createContext, useState, useEffect, useContext } from "react";

const MovieContext = createContext()

export const useMovieContext =() => useContext(MovieContext)

export const MovieProvider = ({children}) =>{
    const [favourites, setFavourites] = useState([])
    useEffect(() =>{
        const storedFav = localStorage.getItem("favourites")
        if (storedFav) setFavourites(JSON.parse(storedFav))
    },[])

    useEffect(() =>{
        localStorage.setItem("favourites", JSON.stringify(favourites))
    },[favourites])
    const addToFavourites = (movie) =>{
        setFavourites(prev => [...prev, movie])
    }
    const removeFromFavourite = (movieId) =>{
        setFavourites(prev => prev.filter(movie => movie.id !== movieId))
    }
    const isFavourite = (movieId) =>{
        return favourites.some(movie => movie.id===movieId)
    }
    const value ={
        favourites,
        addToFavourites,
        removeFromFavourite,
        isFavourite
    }
    return <MovieContext.Provider value = {value}>
        {children}
    </MovieContext.Provider>
}