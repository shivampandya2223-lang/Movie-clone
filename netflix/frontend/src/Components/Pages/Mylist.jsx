// src/Components/Pages/Mylist.jsx
import React from "react";
import { myListStore } from "../MyListStore"; // Zustand store
import { Link } from "react-router-dom";

const BASE_IMAGE = "https://image.tmdb.org/t/p/w300";
const fallbackPoster = "https://placehold.co/300x445?text=No+Poster";

const Mylist = () => {
  const { myList, removeFromList } = myListStore();

  if (!myList || myList.length === 0) {
    return (
      <div className="bg-black min-h-screen text-white flex items-center justify-center">
        <p className="text-xl">Your list is empty.</p>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white p-4">
      <h1 className="text-3xl font-bold mb-6">My List</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {myList.map((movie) => (
          <div
            key={movie.id}
            className="bg-gray-900 rounded-lg overflow-hidden shadow-lg relative"
          >
            <Link to={`/movie/${movie.id}`}>
              <img
                src={
                  movie.poster_path
                    ? `${BASE_IMAGE}${movie.poster_path}`
                    : fallbackPoster
                }
                alt={movie.title || movie.name}
                className="rounded w-full h-[400px] object-cover hover:scale-105 transition"
              />
            </Link>
            <p className="text-white text-center mt-2 truncate">
              {movie.title || movie.name}
            </p>

            <button
              onClick={() => removeFromList(movie.id)}
              className="absolute top-2 right-2 bg-red-600 px-2 py-1 text-white text-sm rounded hover:bg-red-700 transition"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mylist;
