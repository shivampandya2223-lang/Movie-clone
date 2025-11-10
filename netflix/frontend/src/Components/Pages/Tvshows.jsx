// src/Components/Pages/Tvshows.jsx
import React from "react";
import { useMovies } from "../useMovies";

const Tvshows = () => {
  // type = "tv", category = "popular" (you can change category to "top_rated" or "on_the_air")
  const {
    movies: tvShows,
    isLoading,
    page,
    handleNext,
    handlePrevious,
    fallbackPoster,
  } = useMovies("tv", "popular");

  return (
    <div className=" bg-black">
      <h1 className="text-2xl font-bold mb-4">Popular TV Shows</h1>

      {isLoading ? (
        <p className="text-gray-500">
          {Array(10)
            .fill(null)
            .map(() => {
              <div className="h-[300px] w-full bg-gray-600"></div>;
            })}
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {tvShows.map((show) => (
            <div
              key={show.id}
              className="bg-white rounded-lg shadow-md overflow-hidden "
            >
              <img
                src={
                  show.poster_path
                    ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
                    : fallbackPoster
                }
                alt={show.name}
                className="w-full h-[400px] object-cover hover:scale-105 transition"
              />
              <div className="p-3">
                <h2 className="text-sm font-semibold">{show.name}</h2>
                <p className="text-xs text-gray-500">{show.first_air_date}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          onClick={handlePrevious}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-white font-medium">Page {page}</span>
        <button
          onClick={handleNext}
          className="px-4 py-2 bg-sky-600 text-white rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Tvshows;
