import { useEffect, useState } from "react";
import SearchForm from "../components/SearchForm";
import MovieCard from "../components/MediaList/MovieCard";

export default function SearchPage() {
  const [searchFormValues, setSearchFormValues] = useState({
    mediaType: "movie",
    genres: [],
    rating: "All",
  });
  const [queryValue, setQueryValue] = useState("");

  const [data, setData] = useState([]);

  const [minRating, maxRating] =
    searchFormValues.rating === "All"
      ? [0, 100]
      : searchFormValues.rating.split(" - ");

  useEffect(() => {
    const url =
      queryValue.trim() === ""
        ? `${import.meta.env.VITE_API_HOST}/discover/${searchFormValues.mediaType}?sort_by=popularity.desc&with_genres=${searchFormValues.genres.join(",")}&vote_average.gte=${minRating / 10}&vote_average.lte=${maxRating / 10}`
        : `${import.meta.env.VITE_API_HOST}/search/${searchFormValues.mediaType}?query=${queryValue}&sort_by=popularity.desc&vote_average.gte=${minRating / 10}&vote_average.lte=${maxRating / 10}`;
    if (!searchFormValues.mediaType) return;
    fetch(url, {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
      },
    }) // Closing parenthesis for fetch
      .then((res) => res.json())
      .then((data) => setData(data.results));
  }, [searchFormValues, queryValue, minRating, maxRating]);

  console.log({ data });
  return (
    <>
      <div className="mx-auto min-h-screen pt-30 px-10">
        <h1 className="text-2xl mb-10 font-bold">Search</h1>
        <div className="flex gap-2">
          <div className="flex-1">
            <SearchForm setSearchFormValues={setSearchFormValues} />
          </div>
          <div className="flex-3 flex flex-col">
            <div className="mb-4 relative flex items-center">
              <input
                type="text"
                placeholder="Search"
                className="w-full rounded border p-2 pr-10"
                onChange={(e) => setQueryValue(e.target.value)}
              />
            </div>
            <div className=" grid grid-cols-2 md:grid-cols-4 gap-4">
              {data.length > 0 ? (
                data.map((item) => (
                  <MovieCard
                    key={item.id}
                    id={item.id}
                    title={item.title || item.name}
                    releaseDate={item.release_date || item.first_air_date}
                    poster={item.poster_path}
                    point={item.vote_average}
                    mediaType={item.media_type}
                  />
                ))
              ) : (
                <p>No data found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
