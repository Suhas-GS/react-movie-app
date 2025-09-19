import type {MovieCardProps } from '../types'

const MovieCard = ({movie,addFavorites}:MovieCardProps) => {
  const handleFavorites=()=>{
    addFavorites(movie);
  }
  return (
    <div className='movie-card'>
      <img src={movie.Poster} alt={movie.Title} />
      <h3>{movie.Title} ({movie.Year})</h3>
      <button onClick={handleFavorites}>Add To Favorites</button>
    </div>
  )
}

export default MovieCard