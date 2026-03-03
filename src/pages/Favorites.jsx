import { useContext } from "react";
import MovieCard from "../components/MovieCard";
import { FavoritesContext } from "../context/FavoritesContext";

function Favorites() {
  const { favorites } =
    useContext(FavoritesContext);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">
        ❤️ My Favorite Movies
      </h2>

      {favorites.length === 0 && (
        <div className="alert alert-info">
          No favorites added yet.
        </div>
      )}

      <div className="row">
        {favorites.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}

export default Favorites;