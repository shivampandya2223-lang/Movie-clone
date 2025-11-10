import { useMovies } from "./useMovies";
import { Link } from "react-router-dom";
const Home = () => {
  const { movies, isLoading, error, page, handleNext, handlePrevious } =
    useMovies();

  if (isLoading) return <p className="text-white">Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className=" bg-black p-2">
      {/* Movies Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className=" bg-white rounded-lg shadow-2xl overflow-hidden "
          >
            <Link to={`/movie/${movie.id}`}>
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                className="rounded w-full h-[400px] object-cover hover:scale-105 transition"
              />
            </Link>
            <p className="text-black text-center mt-2">{movie.title}</p>
          </div>
        ))}
      </div>

      {/* Pagination Buttons */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={handlePrevious}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-white mt-2 font-semibold">Page {page}</span>
        <button
          onClick={handleNext}
          className="px-4 py-2 bg-gray-700 text-white rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Home;
