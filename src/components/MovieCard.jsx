import { useContext } from "react";
import { Link } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";

function MovieCard({ movie }) {
  const { favorites, toggleFavorite } =
    useContext(FavoritesContext);

  const isFavorite = favorites.some(
    (fav) => fav.imdbID === movie.imdbID
  );

  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100 shadow-sm">
        <Link to={`/movie/${movie.imdbID}`}>
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : ""
            }
            className="card-img-top"
            alt={movie.Title}
            style={{
              height: "350px",
              objectFit: "cover",
            }}
          />
        </Link>

        <div className="card-body d-flex flex-column">
          <h6 className="card-title">
            {movie.Title}
          </h6>
          <p className="text-muted">
            {movie.Year}
          </p>

          <button
            className={`btn mt-auto ${
              isFavorite
                ? "btn-danger"
                : "btn-primary"
            }`}
            onClick={() =>
              toggleFavorite(movie)
            }
          >
            {isFavorite
              ? "❌ Remove"
              : "❤️ Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;