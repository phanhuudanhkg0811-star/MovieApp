import { useState } from "react";
import ActorInfo from "./ActorInfo";

function ActorList({actors}){
    const [isShowMore, setIsShowMore] = useState(false);
    const slicedList = isShowMore ? actors.slice(0,32) : actors.slice(0,4);
    return (
        <>
        <div>
            <h2 className="text-[1.5vw] font-bold mb-4">Actors</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {slicedList.map(actor => {
                    return <ActorInfo key={actor.id} info={actor}/>
                })}
            </div>
        </div>
        <div className="mt-2 text-[1.2vw] hover:border-b hover:text-gray-100 w-fit cursor-pointer" onClick={() => setIsShowMore(!isShowMore)}> {isShowMore ? "Show less" : "Show more"}</div>
        </>
    )
}

export default ActorList;