import { useState } from "react";
import SeasonInfo from "./SeasonInfo";
export default function SeasonList({ seasons = [] }) {
  const [isShowMore, setIsShowMore] = useState(false);
  const slicedList = isShowMore ? seasons.slice(0, 32) : seasons.slice(0, 2);
  return (
    <>
      <div className="mt-2">
        <h2 className="text-[1.5vw] font-bold mb-4">Seasons</h2>
        <div className="flex flex-col gap-4">
          {slicedList.map((season) => {
            return <SeasonInfo key={season.id} info={season} />;
          })}
        </div>
        {seasons.length > 2 && (
          <div
            className="mt-2 text-[1.2vw] hover:border-b hover:text-gray-100 w-fit cursor-pointer"
            onClick={() => setIsShowMore(!isShowMore)}
          >
            {" "}
            {isShowMore ? "Show less" : "Show more"}
          </div>
        )}
      </div>
    </>
  );
}
