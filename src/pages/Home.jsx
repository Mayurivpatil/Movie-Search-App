import { useState } from "react";
import { searchMoviesAPI } from "../api/movieApi";
import Loader from "../components/Loader";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchMovies = async (query) => {
    setLoading(true);
    setError(null);
    setMovies([]);

    try {
      const data = await searchMoviesAPI(query);
      /* If movie not found, API returns:

       {
         "Response": "False",
         "Error": "Movie not found!"
       }
      */
      if (data.Response === "False") {
        setError(data.Error); // Movie not found
      } else {
        setMovies(data.Search);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="container mt-4">
      <SearchBar onSearch={searchMovies} />

      {loading && <Loader />}

      {error && <div className="alert alert-danger mt-4">❌ {error}</div>}

      <div className="row mt-4">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
