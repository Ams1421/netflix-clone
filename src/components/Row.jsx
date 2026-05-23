import axios from "axios";
import { useEffect, useState } from "react";

const imageBase = "https://image.tmdb.org/t/p/original/";

export default function Row({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchMovies() {
      const response = await axios.get(
        `https://api.themoviedb.org/3${fetchUrl}`
      );

      setMovies(response.data.results);
    }

    fetchMovies();
  }, [fetchUrl]);

  return (
    <div className="ml-5 mb-10">
      <h2 className="text-2xl md:text-3xl font-bold mb-5">
        {title}
      </h2>

      <div className="flex overflow-x-scroll gap-4 p-2">
        {movies.map((movie) => (
          <img
            key={movie.id}
            src={`${imageBase}${movie.poster_path}`}
            alt={movie.title || movie.name}
            className="w-[150px] md:w-[220px] rounded-lg hover:scale-110 transition duration-300 cursor-pointer"
          />
        ))}
      </div>
    </div>
  );
}