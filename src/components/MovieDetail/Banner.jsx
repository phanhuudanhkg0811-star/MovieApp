import { FaPlay } from "react-icons/fa";
import CircularProgressBar from "../CircularProgressBar";
import { useState } from "react";
function Banner({ movieInfo, certification, crews }) {
  const [showTrailer, setShowTrailer] = useState(false);

  const trailer = (movieInfo.videos?.results || []).find(
  (vid) => vid.site === "YouTube" && vid.type === "Trailer"
);
const trailerKey = trailer ? trailer.key : null;

  return (
    <>
    {showTrailer && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
    <div className="relative w-full max-w-5xl aspect-video">
      <button 
        className="absolute -top-10 right-0 text-white text-3xl cursor-pointer"
        onClick={() => setShowTrailer(false)}
      >
        ✕
      </button>
      <iframe src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`} className="w-full h-full" allow="autoplay; encrypted-media"></iframe>
    </div>
  </div>
)}
      <div className="relative flex min-h-150 lg:min-h-screen w-full items-center justify-center overflow-hidden text-white">
        <img
          src={movieInfo.backdrop_path && `https://image.tmdb.org/t/p/original${movieInfo.backdrop_path}`}
          alt="background"
          className="absolute inset-0 h-full w-full object-cover brightness-[.2] z-0"
        />
        <div className="relative z-10 flex max-w-7xl items-center gap-6 px-6 lg:gap-8">
          <div className="flex-1">
            <img
              src={`https://image.tmdb.org/t/p/original${movieInfo.poster_path}`}
              alt="poster"
              width={600}
              height={900}
            />
          </div>
          <div className="flex-2 text-white p-4 w-2/3 flex flex-col gap-3">
            <h1 className="text-[2vw] font-bold mb-2">{movieInfo.title || movieInfo.name}</h1>
            <div className="flex gap-2 md:gap-3 items-center text-[1vw]">
              {certification && (
                <p className="border-gray-400 text-gray-400 p-1 border w-fit">
                  {certification}
                </p>
              )}
              <p>{movieInfo.release_date}</p>
              <p>{(movieInfo?.genres || []).map((genre) => genre.name).join(", ")}</p>
            </div>
            <div className="flex items-center">
              <div className="flex gap-2 items-center mt-1">
                <CircularProgressBar percent={Math.round(movieInfo.vote_average * 10)}/>
                <p className="text-[1.1vw]">Rating</p>
              </div>
              <button className="flex items-center gap-2 p-2 rounded-md hover:bg-red-700 transition-all duration-300 cursor-pointer text-[1.2vw] ml-4 text-center" onClick={ () => setShowTrailer(true)}><FaPlay/>{" "}Trailer</button>
            </div>
            <h2 className="text-[1.2vw] font-bold">Overview</h2>
            <p className="text-[1vw] mb-4">{movieInfo.overview}</p>
            {/* print all crew here by group */}
            <div className="grid grid-cols-2 gap-4 text-[1vw] ">
              {Object.entries(crews || {}).map(([job, members]) => (
                <div key={job}>
                  <p className="font-bold">{job}</p>
                  <p className="wrap-break-word line-clamp-2">{members.map((member) => member.name).join(", ")}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Banner;
