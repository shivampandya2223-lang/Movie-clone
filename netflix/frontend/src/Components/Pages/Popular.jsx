// src/Components/Pages/Popular.jsx
import React from "react";
import { useMovies } from "../useMovies";

const Popular = () => {
  // Popular movies
  const {
    movies: popularMovies,
    isLoading: loadingMovies,

    fallbackPoster,
  } = useMovies("movie", "popular");

  // Popular TV shows
  const { movies: popularTV, isLoading: loadingTV } = useMovies(
    "tv",
    "popular"
  );

  return (
    <div className="bg-black">
      {/* Popular Movies */}
      <div>
        <h1 className="text-2xl text-white  p-3 font-bold mb-4">
          Popular Movies
        </h1>
        {loadingMovies ? (
          <p className="text-gray-500">Loading movies...</p>
        ) : (
          <div className="flex overflow-x-auto gap-4">
            {popularMovies.map((movie) => (
              <div
                key={movie.id}
                className="min-w-[200px] bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition"
              >
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : fallbackPoster
                  }
                  alt={movie.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-2">
                  <h2 className="text-sm font-semibold">{movie.title}</h2>
                  <p className="text-xs text-gray-500">{movie.release_date}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Popular TV Shows */}
      <div>
        <h1 className="text-2xl text-white mt-5 font-bold mb-4">
          Popular TV Shows
        </h1>
        {loadingTV ? (
          <p className="text-gray-500">Loading TV shows...</p>
        ) : (
          <div className="flex overflow-x-auto gap-4">
            {popularTV.map((tv) => (
              <div
                key={tv.id}
                className="min-w-[200px] bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition"
              >
                <img
                  src={
                    tv.poster_path
                      ? `https://image.tmdb.org/t/p/w500${tv.poster_path}`
                      : fallbackPoster
                  }
                  alt={tv.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-2">
                  <h2 className="text-sm font-semibold">{tv.name}</h2>
                  <p className="text-xs text-gray-500">{tv.first_air_date}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Popular;
