/* eslint-disable no-unused-vars */
// src/Components/Pages/Home.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTrendingMovies } from "../🔹 useTrendingMovies";
import { useTrendingTV } from "../useTrendingTv";
import { usePopular } from "../usePopular";

const BASE_IMAGE = "https://image.tmdb.org/t/p/w500";
const BIG_IMAGE = "https://image.tmdb.org/t/p/original";
const fallbackPoster = "https://placehold.co/300x445?text=No+Poster";
const fallbackBackdrop = "https://placehold.co/1920x1080?text=No+Poster";

const Slider = ({ title, items }) => (
  <div className="px-6 py-8 ">
    <h2 className="text-2xl text-white font-bold mb-4">{title}</h2>
    <div className="flex gap-4 overflow-x-scroll scrollbar-hide">
      {items.map((item) => (
        <motion.div
          key={item.id}
          whileHover={{ scale: 1.1 }}
          className="min-w-[200px] bg-gray-900 rounded-lg overflow-hidden shadow-lg"
        >
          <img
            src={
              item.poster_path
                ? `${BASE_IMAGE}${item.poster_path}`
                : fallbackPoster
            }
            alt={item.title || item.name}
            className="w-full h-72 object-cover"
          />
          <div className="p-2 text-white">
            <p className="text-sm font-semibold truncate">
              {item.title || item.name}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const Home = () => {
  const {
    movies,
    isLoading: loadingMovies,
    error: errorMovies,
  } = useTrendingMovies();
  const { tv, isLoading: loadingTV, error: errorTV } = useTrendingTV();
  const { popular, isLoading: loadingPop, error: errorPop } = usePopular();

  const [currentIndex, setCurrentIndex] = useState(0);

  // Hero slideshow (auto-rotate)
  useEffect(() => {
    if (movies.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % movies.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [movies]);

  if (loadingMovies || loadingTV || loadingPop) {
    return <p className="text-center text-white p-6">Loading...</p>;
  }

  if (errorMovies || errorTV || errorPop) {
    return <p className="text-red-500 p-6">Error fetching data</p>;
  }

  if (!movies.length) {
    return <p className="text-white p-6">No content found.</p>;
  }

  // Hero movie
  const heroMovie = movies[currentIndex];
  const bgImage = heroMovie?.backdrop_path
    ? `${BIG_IMAGE}${heroMovie.backdrop_path}`
    : fallbackBackdrop;

  return (
    <div className="bg-black h-[calc(100vh-50px)] text-white">
      {/* Hero Section */}
      <div className="relative h-[calc(100vh-50px)] w-full overflow-hidden">
        <AnimatePresence>
          <motion.div
            key={heroMovie.id}
            className="absolute inset-0 bg-cover bg-center flex items-end"
            style={{ backgroundImage: `url(${bgImage})` }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5 }}
          >
            <div className="bg-gradient-to-t from-black/80 to-transparent w-full p-10">
              <h1 className="text-4xl font-bold">{heroMovie.title}</h1>
              <p className="max-w-xl mt-4 text-lg line-clamp-3">
                {heroMovie.overview}
              </p>
              <div className="flex gap-4 mt-6">
                <button className="bg-red-600 px-6 py-2 rounded-md hover:bg-red-700 transition">
                  ▶ Play
                </button>
                <button className="bg-gray-600 px-6 py-2 rounded-md hover:bg-gray-700 transition">
                  ℹ More Info
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <Slider title="Trending Movies" items={movies || []} />
      <Slider title="Trending TV Shows" items={tv || []} />
      <Slider title="Popular Now" items={popular || []} />
    </div>
  );
};

export default Home;
