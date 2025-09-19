import { useEffect, useState } from 'react'
import './App.css'
import MovieList from './components/MovieList'
import SearchBar from './components/SearchBar'
import type { Movie } from './types'
import FavoritesList from './components/FavoritesList'

const BASE_URL = "http://www.omdbapi.com/"
const API_KEY = "d5829d49";

function App() {
  const[movies,setMovies] = useState<Movie[]>([]);
  const[loading,setLoading] = useState(false);
  const[error,setError] = useState("");
  const[favorites,setFavorites] = useState<Movie[]>([]);
  const[loaded,setLoaded] = useState(false);

  const fetchMovies = async(query:string) =>{
    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
      if (!res.ok) {
        throw new Error(`${res.status}`);
      }
      const data = await res.json();
      if (data.Response === "True") {
        setMovies(data.Search);
      }else{
        setMovies([]);
        setError(data.Error);
      }
    } catch (error) {
      setError(`${error}`);
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
    setLoaded(true);
  }, []);

  useEffect(()=>{
    if (loaded) {
      localStorage.setItem("favorites",JSON.stringify(favorites));
    }
  },[favorites,loaded]);

  const addToFavorites = (movie:Movie)=>{
    if(!favorites.find((m)=>m.imdbID === movie.imdbID)){
      setFavorites((prev)=>[...prev,movie]);
    }
  }

  const removeFromFavorites = (imdbID:string)=>{
    setFavorites((prev)=>prev.filter((m)=>m.imdbID !== imdbID));
  }

  return (
    <div className='app'>
      <h1>Mid Ass React Movie App</h1>
      <SearchBar onSearch={fetchMovies}/>

      {loading && <p>Loading...</p>}
      {error && <p style={{color:"red"}}>{error}</p>}

      <MovieList movies={movies} addFavorites={addToFavorites}/>
      <FavoritesList favorites={favorites} removeFavorites={removeFromFavorites}/>

    </div>
  )
}

export default App
