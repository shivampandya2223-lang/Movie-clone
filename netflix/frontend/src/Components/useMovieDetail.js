// src/Components/Hooks/useMovieDetail.js
import { useEffect, useState } from "react";

const API_KEY = "85a7ef6dfa70255e55495d69e60b7037";
const BIG_IMAGE = "https://image.tmdb.org/t/p/original";

export const useMovieDetail = (id, type = "movie") => {
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchMovieDetail = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/${type}/${id}?api_key=${API_KEY}&language=en-US`
        );
        if (!res.ok) throw new Error("Failed to fetch movie detail");

        const data = await res.json();
        setMovie(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieDetail();
  }, [id, type]);

  return { movie, isLoading, error, BIG_IMAGE };
};
