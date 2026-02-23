import { FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";
import Image from "../Image";
import { useModalContext } from "../../context/ModalProvider";

const Movie = (props) => {
  const { openPopup } = useModalContext();
  const {
    data: { id, backdrop_path, title, release_date, overview, trailerKey },
  } = props;
  return (
    <div>
      <Image
        src={backdrop_path && `https://image.tmdb.org/t/p/original${backdrop_path}`}
        width={400}
        height={200}
        className={"aspect-video brightness-50 w-full object-center"}
      />
      <div className="absolute bottom-[15%] left-8 w-1/2 sm:w-1/3">
        <p className="mb-2 font-bold sm:text-[2vw]">{title}</p>
        <div>
          {/* <p className="mb-1 inline-block border border-gray-400 p-1 text-gray-400">
            PG13
          </p> */}
          <p className="text-[1.2vw]">{release_date}</p>
        </div>
        <div>
          <div className="mt-4 hidden text-[1.2vw] sm:block">
            <p className="mb-2 font-bold">Overview</p>
            <p>{overview}</p>
          </div>
          <div className="mt-4">
            <button
              className="text-[2vw] mr-2 rounded bg-white px-4 py-2 text-black lg:text-lg cursor-pointer disabled:cursor-not-allowed disabled:bg-gray-500"
              onClick={() => {
                openPopup(
                  <iframe
                    title="Trailer"
                    src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                    className="aspect-video w-[50vw]"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />,
                );
              }}
              disabled={!trailerKey}
            >
              <FaPlay className="inline-block" /> Trailer
            </button>
            <Link
              to={`/movie/${id}`}
              className="text-[2vw] rounded bg-slate-300/35 px-4 py-2 lg:text-lg cursor-pointer"
            >
              View Detail
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Movie;
