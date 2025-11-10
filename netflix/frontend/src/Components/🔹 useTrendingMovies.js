// src/Components/Hooks/useTrendingMovies.js
import { useEffect, useState } from "react";

const API_KEY = "85a7ef6dfa70255e55495d69e60b7037"; // Your TMDb API key
const fallbackPoster = "https://placehold.co/300x445?text=No+Poster";

export const useTrendingMovies = () => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchTrending = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}&page=${page}`
        );
        if (!res.ok) throw new Error("Failed to fetch trending movies");
        const data = await res.json();
        setMovies(data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrending();
  }, [page]);

  const handleNext = () => setPage((prev) => prev + 1);
  const handlePrevious = () => setPage((prev) => (prev > 1 ? prev - 1 : 1));

  return {
    movies,
    isLoading,
    error,
    page,
    handleNext,
    handlePrevious,
    fallbackPoster,
  };
};
