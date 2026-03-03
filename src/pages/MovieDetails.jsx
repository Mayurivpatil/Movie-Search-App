import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetailsAPI } from "../api/movieApi";
import Loader from "../components/Loader";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovieDetailsAPI(id);

        if (data.Response === "False") {
          setError(data.Error);
        } else {
          setMovie(data);
        }
      } catch {
        setError("Failed to load movie details.");
      }
    };

    fetchMovie();
  }, [id]);

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">
          ❌ {error}
        </div>
      </div>
    );
  }

  if (!movie) return <Loader />;

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h2>{movie.Title}</h2>
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="img-fluid my-3"
          style={{ maxHeight: "400px" }}
        />
        <p><strong>Year:</strong> {movie.Year}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Director:</strong> {movie.Director}</p>
        <p><strong>Plot:</strong> {movie.Plot}</p>
      </div>
    </div>
  );
}

export default MovieDetails;