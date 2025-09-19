import type { MovieListProps } from '../types'
import MovieCard from './MovieCard';



const MovieList = ({movies,addFavorites}:MovieListProps) => {
    if (!movies.length) {
        return null;
    }
  return (
    <div className='movie-list'>
        {movies.map((movie)=>(
            <MovieCard key={movie.imdbID} movie={movie} addFavorites={addFavorites}/>
        ))}
    </div>
  )
}

export default MovieList