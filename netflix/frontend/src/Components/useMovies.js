// src/Components/Hooks/useMovies.js
import { useEffect, useState } from "react";
import { useSearchStore } from "./useSearchStore";

const API_KEY = "85a7ef6dfa70255e55495d69e60b7037";
const fallbackPoster = "https://placehold.co/300x445?text=No+Poster";

export const useMovies = (type = "movie", category = "popular") => {
  const { searchMovie } = useSearchStore();

  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  //reset the page when user search

  useEffect(() => {
    const fetchMovies = async () => {
      setIsLoading(true);
      try {
        let url = "";

        if (searchMovie) {
          setPage(1);

          // TMDb search endpoint
          url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
            searchMovie
          )}&page=${page}`;
        } else {
          // Trending / Popular endpoint
          url = `https://api.themoviedb.org/3/${type}/${category}?api_key=${API_KEY}&language=en-US&page=${page}`;
        }

        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch TMDb movies");
        const data = await res.json();
        setMovies(data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [type, category, page, searchMovie]);

  const handleNext = () => setPage((p) => p + 1);
  const handlePrevious = () => setPage((p) => (p > 1 ? p - 1 : 1));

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
