import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Movie from "./Components/Movie";
import TvShows from "./Components/Pages/Tvshows";
import Popular from "./Components/Pages/Popular";
import Language from "./Components/Pages/Language";
import MyList from "./Components/Pages/Mylist";
import Home from "./Components/Pages/Home";
import Login from "./Components/Pages/Login";
import MovieDetail from "./Components/Pages/MovieDetail";

const App = () => {
  return (
    <>
      <Navbar />
      <div>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/movies" element={<Movie />} />
          <Route path="/tv" element={<TvShows />} />
          <Route path="/popular" element={<Popular />} />
          <Route path="/language" element={<Language />} />
          <Route path="/mylist" element={<MyList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
