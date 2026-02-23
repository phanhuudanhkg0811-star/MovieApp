import CircularProgressBar from "../CircularProgressBar";
import Image from "../Image";

export default function SeasonInfo({info}){
    return (
        <>
        <div className="border border-gray-300 p-4 flex rounded-xl items-center">
            <div>
                <Image src={info.poster_path &&`https://image.tmdb.org/t/p/w185${info.poster_path}`} width={185} height={278} className={`rounded-lg w-full`}/>
            </div>
            <div className="flex-1 ml-4">
                <h3>{info.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                    <CircularProgressBar percent={Math.round(info.vote_average * 10)}/>
                    <p className="">Rating</p>
                </div>
                <p className="mt-3 overflow-hidden line-clamp-4 lg:line-clamp-6 text-gray-500">{info.overview ? info.overview : "N/A"}</p>
            </div>
        </div>
        </>
    )
}