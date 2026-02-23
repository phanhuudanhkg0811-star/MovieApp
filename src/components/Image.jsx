import { useEffect, useState } from "react";

export default function ImageComponent({ src, width, height, className }) {
  const [currentSrc, setCurrentSrc] = useState(
    `https://placehold.co/${width}x${height}.png?text=Loading`,
  );
  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setCurrentSrc(src);
    };
  }, [src]);
  return (
    <img
      src={currentSrc}
      alt="image"
      width={width}
      height={height}
      className={(currentSrc == src || !src) ? className : className + " blur-md" }
    />
  );
}
