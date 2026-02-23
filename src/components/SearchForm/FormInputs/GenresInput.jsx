import { useEffect, useState } from "react";
import { useWatch } from "react-hook-form";

const GenresInput = ({ control, onChange, value = [] }) => {
  const mediaType = useWatch({ name: "mediaType", control });
  const [data, setData] = useState({});

  useEffect(() => {
    if (!mediaType) return;
    fetch(
      `${import.meta.env.VITE_API_HOST}/genre/${mediaType}/list?language=en-US`, {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
        },
      }
    ).then((res) => res.json()).then((data) => setData(data));
  }, [mediaType]);



  useEffect(() => {
    onChange([]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mediaType])

  return (
    <div className="flex flex-wrap gap-1">
      {(data.genres || []).map((genre) => (
        <p
          key={genre.id}
          className={`cursor-pointer rounded-lg border px-2 py-1 ${value.includes(genre.id) ? "bg-black text-white" : ""}`}
          onClick={() => {
            let newValue = [...value];
            if (value.includes(genre.id)) {
              newValue = newValue.filter((g) => g !== genre.id);
            } else {
              newValue = [...newValue, genre.id];
            }
            onChange(newValue);
          }}
        >
          {genre.name}
        </p>
      ))}
    </div>
  );
};
export default GenresInput;
