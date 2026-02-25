import React, { useEffect } from 'react'
import MovieCard from '../components/MovieCard'
import { useState } from 'react'
import "../css/Home.css"
import { useLocation } from 'react-router-dom'
import { searchMovies, getPopularMovies } from '../Services/api'
function Home() {
    const[searchQuery, setSearchQuery] = useState("")
    const [movies, setMovies] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const location = useLocation()
   
    useEffect(() => {
        const loadPopularMovies= async () =>{
            try{
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
                setSearchQuery("")
            } catch (err){
                console.log(err)
                setError("Failed to load movies...")
            } finally{
                setLoading(false)
            }
        }
        loadPopularMovies()
    }, [location.key])

 const handleSearch = async (e) =>{
    e.preventDefault()
      if(!searchQuery.trim()) return
      if(loading) return
      
      setLoading(true)

      try{const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setError(null)
      } catch(err){setError("Failed to load movies...")

      } finally{setLoading(false)}
 }

  return (
   <>
   <div className='home'>
    <form onSubmit={handleSearch} className='search-form'>
        <input type='text' placeholder='search for your fav movie' className='search-input'
        value={searchQuery}
        onChange={(e) =>setSearchQuery(e.target.value)}
        ></input>
        <button type='submit' className='search-button'>Search</button>
    </form>
    {error && <div className='error-message'>{error}</div>}
    {loading? (<div className='loading'>loading...</div>) :(<div className='movies-grid'>
        {movies?.map((movie) =>(<MovieCard movie = {movie} key = {movie.id}/>) )}
    </div>
    )}
   </div>
   </>
  )
}

export default Home