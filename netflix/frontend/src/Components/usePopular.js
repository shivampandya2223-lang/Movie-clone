import { useEffect, useState } from "react";

export const usePopular = () => {
  const [popular, setPopular] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "85a7ef6dfa70255e55495d69e60b7037"; // Your TMDb API key

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
        );
        if (!res.ok) throw new Error("Failed to fetch popular movies");
        const data = await res.json();
        setPopular(data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPopular();
  }, []);

  return { popular, isLoading, error };
};
