import { Link } from "react-router-dom";
import Image from "../Image";
function ActorInfo({ info }) {
  const profileUrl = info.profile_path
    ? `https://image.tmdb.org/t/p/w185${info.profile_path}`
    : "/ActorNoImage.svg"; // Ảnh mặc định nếu profile_path bị null
  return (
    <>
      <Link to={`/people/${info.id}`} className="flex flex-col rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between ">
          <Image
            src={profileUrl}
            alt="info"
            width={210}
            height={300}
            className="w-full rounded-lg"
          />
        </div>
        <div className="p-3 flex-1">
            <p className="mt-2 font-bold truncate">{info.name}</p>
            <p className="text-slate-300">{info.character}</p>
        </div>
      </Link>
    </>
  );
}

export default ActorInfo;
