/* eslint-disable no-unused-vars */
// src/Components/Pages/MovieDetail.jsx
import React from "react";
import { useParams } from "react-router-dom";
import { useMovieDetail } from "../useMovieDetail";
import { motion } from "framer-motion";
import { myListStore } from "../MyListStore";

const MovieDetail = () => {
  const { id, type } = useParams(); // type: "movie" or "tv"
  const { movie, isLoading, error, BIG_IMAGE } = useMovieDetail(id, type);
  const { myList, addToList, removeFromList } = myListStore();

  const isInList = movie ? myList.some((m) => m.id === movie.id) : false;

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p>Loading...</p>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        <p>{error}</p>
      </div>
    );

  if (!movie)
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p>No movie found</p>
      </div>
    );

  const releaseDate = movie.release_date || movie.first_air_date;
  const title = movie.title || movie.name;
  const genres = movie.genres?.map((g) => g.name).join(", ");
  const rating = movie.vote_average?.toFixed(1);

  return (
    <motion.div
      className="bg-black text-white min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero Section */}
      <div
        className="relative h-[70vh] md:h-[80vh] bg-cover bg-center flex items-end"
        style={{
          backgroundImage: `url(${BIG_IMAGE}${movie.backdrop_path})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start gap-6 p-6 md:p-12">
          {/* Poster */}
          <img
            src={`${BIG_IMAGE}${movie.poster_path}`}
            alt={title}
            className="w-48 md:w-64 rounded-xl shadow-xl flex-shrink-0"
          />

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
            <p className="mt-2 text-gray-300 line-clamp-5">{movie.overview}</p>

            <div className="mt-4 flex flex-wrap gap-4 text-gray-400 text-sm">
              <span>Release: {releaseDate}</span>
              {genres && <span>Genres: {genres}</span>}
              {rating && <span>Rating: {rating}/10</span>}
              {movie.runtime && <span>Runtime: {movie.runtime} min</span>}
            </div>

            {/* Buttons */}
            <div className="mt-6 flex gap-4">
              <button className="bg-red-600 px-6 py-2 rounded-md hover:bg-red-700 transition">
                ▶ Play
              </button>
              <button
                onClick={() =>
                  isInList ? removeFromList(movie.id) : addToList(movie)
                }
                className={`px-6 py-2 rounded-md transition ${
                  isInList
                    ? "bg-gray-700 hover:bg-gray-600"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {isInList ? "✓ Added" : "+ My List"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Additional Section */}
      <div className="px-6 md:px-12 py-8">
        <h2 className="text-2xl font-bold mb-4">More Like This</h2>
        {/* You can render similar movies here using another hook */}
      </div>
    </motion.div>
  );
};

export default MovieDetail;
