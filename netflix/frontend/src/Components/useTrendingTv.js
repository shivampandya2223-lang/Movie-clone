// src/hooks/useTrendingTV.js
import { useEffect, useState } from "react";

export const useTrendingTV = () => {
  const [tv, setTv] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "85a7ef6dfa70255e55495d69e60b7037"; // Your TMDb v3 API key

  useEffect(() => {
    const fetchShows = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/trending/tv/week?api_key=${API_KEY}`
        );
        if (!res.ok) throw new Error("Failed to fetch TV shows");
        const data = await res.json();
        setTv(data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchShows();
  }, []);

  return { tv, isLoading, error }; // 👈 return tv not shows
};
