import MovieCard from "../MediaList/MovieCard";

function RelatedMediaList({ movies = [] }) {
  const slicedList = movies.slice(0, 8);
  return (
    <>
      <h2 className="text-[1.5vw] font-bold mb-5">More like this</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {slicedList.map((movie) => {
          return (
            <MovieCard
              id={movie.id}
              key={movie.id}
              title={movie.title || movie.name}
              releaseDate={movie.release_date || movie.first_air_date}
              poster={movie.poster_path}
              point={movie.vote_average}
              mediaType={movie.media_type || "movie"}
            />
          );
        })}
      </div>
    </>
  );
}

export default RelatedMediaList;
