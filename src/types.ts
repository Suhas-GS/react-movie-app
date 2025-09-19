export type Movie = {
    Title:string,
    Year:string,
    imdbID:string,
    Type:string,
    Poster:string
}

export type MovieListProps = {
    movies:Movie[],
    addFavorites:(movie:Movie)=>void
}

export type MovieCardProps = {
  movie:Movie,
  addFavorites:(movie:Movie)=>void
}

export type FavoritesListProps = {
  favorites:Movie[],
  removeFavorites:(imdbID:string)=>void
}

export type FavoritesCardProps = {
  movie:Movie,
  removeFavorites:(imdbID:string)=>void
}