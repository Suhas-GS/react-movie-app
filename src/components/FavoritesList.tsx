import type { FavoritesListProps } from "../types";
import FavoritesCard from "./FavoritesCard";

const FavoritesList = ({ favorites, removeFavorites }: FavoritesListProps) => {
  if (!favorites.length) {
    return null;
  }
  return (
    <div>
      <h3>Favorites</h3>
      <div className="movie-list">
        {favorites.map((favorite) => (
          <FavoritesCard
            key={favorite.imdbID}
            movie={favorite}
            removeFavorites={removeFavorites}
          />
        ))}
      </div>
    </div>
  );
};

export default FavoritesList;
