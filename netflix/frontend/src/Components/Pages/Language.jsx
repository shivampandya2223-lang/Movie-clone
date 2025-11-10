import React, { useState } from "react";
import { useMovies } from "../useMovies"; // your TMDb hook

const languages = [
  { code: "en", name: "English" },
  { code: "hi", name: "Hindi" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "ja", name: "Japanese" },
];

const Language = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  // Fetch movies in the selected language
  const {
    movies,
    isLoading,
    page,
    handleNext,
    handlePrevious,
    fallbackPoster,
  } = useMovies(
    "movie",
    "popular", // or "top_rated" etc.
    selectedLanguage ? selectedLanguage.code : null
  );

  return (
    <div className="bg-black h-screen">
      {!selectedLanguage ? (
        <>
          <h1 className="text-2xl font-bold mb-4">Select a Language</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {languages.map((lang) => (
              <button
                key={lang.code}
                className="px-4 py-2 bg-sky-600 text-white rounded hover:bg-sky-700"
                onClick={() => setSelectedLanguage(lang)}
              >
                {lang.name}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <button
            className="mb-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            onClick={() => setSelectedLanguage(null)}
          >
            ← Back to Languages
          </button>
          <h1 className="text-2xl font-bold mb-4">
            Movies in {selectedLanguage.name}
          </h1>

          {isLoading ? (
            <p>Loading movies...</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {movies.map((m) => (
                <div
                  key={m.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition"
                >
                  <img
                    src={
                      m.poster_path
                        ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
                        : fallbackPoster
                    }
                    alt={m.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-3">
                    <h2 className="text-sm font-semibold">{m.title}</h2>
                    <p className="text-xs text-gray-500">{m.release_date}</p>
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
            <span className="text-gray-700 font-medium">Page {page}</span>
            <button
              onClick={handleNext}
              className="px-4 py-2 bg-sky-600 text-white rounded"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Language;
