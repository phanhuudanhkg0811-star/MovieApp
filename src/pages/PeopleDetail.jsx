/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../components/Loading";
import Image from "../components/Image";
import MovieCard from "../components/MediaList/MovieCard";

const GENDER_MAPPING = {
    0: 'Not set/Unknown',
    1: 'Female',
    2: 'Male',
    3: 'Non-binary'
}

export default function PeopleDetail() {
  const [isLoading, setIsLoading] = useState(false);
  const [peopleInfo, setPeopleInfo] = useState({});
  const id = useParams().id;
  
  useEffect(() => {
    setIsLoading(true);
    fetch(
      `${import.meta.env.VITE_API_HOST}/person/${id}?append_to_response=combined_credits`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
        },
      },
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setPeopleInfo(data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [id]);

  console.log(peopleInfo);

  if (isLoading) return <Loading />;
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 flex gap-6 min-h-screen pt-30">
        <div className="flex-1 flex flex-col">
          <Image
            src={peopleInfo.profile_path && `https://image.tmdb.org/t/p/original${peopleInfo.profile_path}`}
            width={400}
            height={600}
            className={`rounded-md w-full aspect-2/3`}
          />
          <div className="flex-1 flex flex-col gap-3">
            <h2 className="text-md md:text-xl font-bold mt-4">Personal Info</h2>
            <div>
              <h3 className="text-sm md:text-md font-bold">Known For</h3>
              <p>{peopleInfo.known_for_department}</p>
            </div>
            <div>
              <h3 className="text-sm md:text-md font-bold">Gender</h3>
              <p>{GENDER_MAPPING[peopleInfo.gender]}</p>
            </div>
            <div>
              <h3 className="text-sm md:text-md font-bold">Place of Birth</h3>
              <p>{peopleInfo.place_of_birth || "N/A"}</p>
            </div>
            <div>
              <h3 className="text-sm md:text-md font-bold">Birthday</h3>
              <p>{peopleInfo.birthday || "N/A"}</p>
            </div>
            <div>
              <h3 className="text-sm md:text-md font-bold">Deathday</h3>
              <p>{peopleInfo.deathday ? peopleInfo.deathday : "N/A"}</p>
            </div>
          </div>
        </div>
        <div className="flex-2">
          <h1 className="text-2xl md:text-3xl font-bold mb-4">{peopleInfo.name}</h1>
          <div>
            <h2 className="text-md md:text-xl font-bold">Biography</h2>
            <p className="text-md whitespace-pre-line leading-relaxed">{peopleInfo.biography?.replace(/\n\s*\n/g, '\n')}</p> {/*whitespace-pre-line*/}
          </div>
          <div className="flex flex-col gap-3 mt-4">
            <h2 className="text-md md:text-xl font-bold">Know For</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {/*Use lazy load here */}
              {peopleInfo.combined_credits?.cast
                .filter((credit) => credit.media_type !== "person")
                .map((credit) => (
                  <MovieCard
                    id={credit.id}
                    title={credit.title || credit.name}
                    releaseDate={credit.release_date || credit.first_air_date}
                    poster={credit.poster_path}
                    point={credit.vote_average}
                    mediaType={credit.media_type}
                    key={credit.id}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
