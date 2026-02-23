import PaginateIndicator from "./PaginateIndicator";
import Movie from "./Movie";
import { useEffect, useState } from "react";

const FeatureMovies = () => {
  const [movies, setMovies] = useState([]);
  const [activeMovieId, setActiveMovieId] = useState();

  useEffect(() => {
    const fetchMoviesAndTrailers = async () => {
      try {
        const res = await fetch(
          "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
          {
            method: "GET",
            headers: {
              accept: "application/json",
              Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
            },
          },
        );
        const data = await res.json();
        const popularMovies = data.results.slice(0, 4);

        const moviesWithTrailers = await Promise.all(
          popularMovies.map(async (movie) => {
            const videoRes = await fetch(
              `https://api.themoviedb.org/3/movie/${movie.id}/videos?language=en-US`,
              {
                headers: {
                  accept: "application/json",
                  Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
                },
              },
            );
            const videoData = await videoRes.json();
            const trailer = videoData.results.find(
              (vid) => vid.site === "YouTube" && vid.type === "Trailer",
            );
            return { ...movie, trailerKey: trailer ? trailer.key : null };
          }),
        );

        setMovies(moviesWithTrailers);
        if (moviesWithTrailers.length > 0) {
          setActiveMovieId(moviesWithTrailers[0].id);
        }
      } catch (error) {
        console.error("Failed to fetch feature movies:", error);
      }
    };

    fetchMoviesAndTrailers();
  }, []);

  useEffect(() => {
    if (movies.length === 0) return;

    const intervalId = setInterval(() => {
      setActiveMovieId((currentId) => {
        const currentIndex = movies.findIndex((movie) => movie.id === currentId);
        const nextIndex = (currentIndex + 1) % movies.length;
        return movies[nextIndex].id;
      });
    }, 9000);

    return () => clearInterval(intervalId);
  }, [movies]);

  return (
    <div className="relative text-white max-h-screen overflow-hidden">
      {movies
        .filter((movie) => movie.id === activeMovieId)
        .map((movie) => (
          <Movie key={movie.id} data={movie} />
        ))}

      <PaginateIndicator
        movies={movies}
        activeMovieId={activeMovieId}
        setActiveMovieId={setActiveMovieId}
      />
    </div>
  );
};
export default FeatureMovies;
