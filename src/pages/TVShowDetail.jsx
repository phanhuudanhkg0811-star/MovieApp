import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../components/Loading";
import Banner from "../components/MovieDetail/Banner";
import ActorList from "../components/MovieDetail/ActorList";
import Information from "../components/MovieDetail/Information";
import RelatedMediaList from "../components/MovieDetail/RelatedMediaList";
import SeasonList from "../components/MovieDetail/SeasonList";

function TVShowDetail() {
  const id = useParams().id;
  const [movieInfo, setMovieInfo] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [relatedMovies, setRelatedMovies] = useState([]);
  // useEffect(() => {
  //   setIsLoading(true);
  //   fetch(
  //     `https://api.themoviedb.org/3/movie/${id}?append_to_response=release_dates,credits,videos`,
  //     {
  //       method: "GET",
  //       headers: {
  //         Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
  //       },
  //     },
  //   )
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log(data);
  //       setMovieInfo(data);
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     })
  //     .finally(() => {
  //       setIsLoading(false);
  //     });
  // }, [id]);
  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        setIsLoading(true);
        window.scrollTo(0, 0);
        // 1. Khai báo các URL cần fetch
        const movieUrl = `https://api.themoviedb.org/3/tv/${id}?append_to_response=content_ratings,aggregate_credits,videos`;
        const relatedMovieUrl = `https://api.themoviedb.org/3/tv/${id}/recommendations?language=en-US&page=1`;

        const options = {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`, //
          },
        };

        // 2. Chạy tất cả cùng lúc bằng Promise.all
        const [resInfo, resRelatedMovies] = await Promise.all([
          fetch(movieUrl, options),
          fetch(relatedMovieUrl, options),
        ]);

        // 3. Giải nén dữ liệu JSON đồng loạt
        const [dataInfo, dataRelatedMovie] = await Promise.all([
          resInfo.json(),
          resRelatedMovies.json(),
        ]);

        setMovieInfo(dataInfo);
        setRelatedMovies(dataRelatedMovie);
      } catch (error) {
        console.error("Lỗi khi fetch dữ liệu:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieData();
  }, [id]);
  const certification = (movieInfo?.content_ratings?.results || []).find(result => result?.iso_3166_1 === "US")?.rating;
  console.log(certification);

    const crews = (movieInfo.aggregate_credits?.crew || [])
    .filter((crew) => ["Director", "Screenplay", "Writer"].includes(crew.jobs[0].job))
    .map((crew) => ({ id: crew.id, job: crew.jobs[0].job, name: crew.name }));



  const groupedCrews = crews.reduce((acc, crew) => {
    (acc[crew.job] = acc[crew.job] || []).push(crew);
    return acc;
  }, {});

  if (isLoading) {
    return <Loading />;
  }

  

  console.log(relatedMovies);

  return (
    <>
      <Banner movieInfo={movieInfo} certification={certification} crews={groupedCrews} />
      <div className="flex mx-5 lg:mx-20 my-2 mt-4 gap-8">
        <div className="flex-2 flex flex-col gap-5">
          <ActorList actors={movieInfo?.aggregate_credits?.cast || []} />
          <SeasonList seasons = {movieInfo?.seasons}/>
          <RelatedMediaList movies={relatedMovies.results} />
        </div>
        <div className="flex-1">
          <Information info={movieInfo} />
        </div>
      </div>
    </>
  );
}

export default TVShowDetail;
