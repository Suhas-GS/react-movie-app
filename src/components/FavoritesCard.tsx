import type { FavoritesCardProps } from "../types";

const FavoritesCard = ({ movie, removeFavorites }: FavoritesCardProps) => {
    const handleRemove = ()=>{
        removeFavorites(movie.imdbID);
    }
  return (
    <div className="movie-card">
      <img src={movie.Poster} alt={movie.Title} />
      <h3>
        {movie.Title} ({movie.Year})
      </h3>
      <button onClick={handleRemove}>Remove</button>
    </div>
  );
};

export default FavoritesCard;
