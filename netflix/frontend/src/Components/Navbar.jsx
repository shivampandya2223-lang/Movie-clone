import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IoMdSearch } from "react-icons/io";
import {
  FaUserCircle,
  FaCat,
  FaDog,
  FaFish,
  FaFrog,
  FaHorse,
  FaCrow,
  FaDragon,
  FaHippo,
  FaSpider,
  FaKiwiBird,
} from "react-icons/fa";
import "./Navbar.css";
import { useSearchStore } from "./useSearchStore";
import { useAuthStore } from "../useAuthStore";

const profileIcons = [
  FaCat,
  FaDog,
  FaFish,
  FaFrog,
  FaHorse,
  FaCrow,
  FaDragon,
  FaHippo,
  FaSpider,
  FaKiwiBird,
];

const Navbar = () => {
  const [showSearchBar, setShowSearchBar] = useState(false);
  const { searchMovie, setSearchMovie } = useSearchStore();
  const [showLogout, setShowLogout] = useState(false);

  const { user, isLoggedIn, logout } = useAuthStore();

  const handlesearch = () => {
    setShowSearchBar((prev) => !prev);
  };

  const UserIcon = user?.profileIcon
    ? profileIcons[user.profileIcon] || FaUserCircle
    : FaUserCircle;
  useEffect(() => {
    if (showLogout) {
      const timer = setTimeout(() => {
        setShowLogout(false);
      }, 3000); // auto close after 5s

      return () => clearTimeout(timer); // cleanup when unmounted or showLogout changes
    }
  }, [showLogout]);

  return (
    <div className="p-4 flex justify-between items-center px-20 w-full bg-white bg-opacity-80 z-50">
      <div className="text-3xl font-bold text-red-800 cursor-pointer">
        Netflix
      </div>

      <div className="flex items-center gap-9 text-black font-medium">
        <Link to="/home" className="nav-links">
          Home
        </Link>
        <Link to="/movies" className="nav-links">
          Movies
        </Link>
        <Link to="/tv" className="nav-links">
          TV Shows
        </Link>
        <Link to="/popular" className="nav-links">
          New & Popular
        </Link>
        <Link to="/language" className="nav-links">
          Language
        </Link>
        <Link to="/mylist" className="nav-links">
          My List
        </Link>
      </div>

      <div className="flex items-center gap-4 text-black text-xl">
        {showSearchBar ? (
          <div className="relative transition-all duration-700 ease-in-out">
            <input
              value={searchMovie}
              onChange={(e) => setSearchMovie(e.target.value)}
              placeholder="Search here..."
              className="bg-black rounded-2xl text-white pl-3 pr-10 py-1.5 border-none outline-none w-64"
            />
            <IoMdSearch
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white cursor-pointer"
              onClick={handlesearch}
            />
          </div>
        ) : (
          <IoMdSearch
            className="cursor-pointer text-black"
            onClick={handlesearch}
          />
        )}

        {isLoggedIn ? (
          <>
            <div className="flex items-center pl-4 gap-2 cursor-pointer relative">
              <UserIcon
                onClick={() => setShowLogout((prev) => !prev)}
                className="text-2xl hover:text-gray-400"
              />
              <span className="text-sm">{user.fullName}</span>

              {showLogout && (
                <div className="absolute right-0 top-8 bg-black text-white text-sm rounded-md shadow-md p-2 z-[9999]">
                  <button
                    onClick={() => logout()}
                    className=" text-white hover:text-red-600"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <Link to="/login" className="nav-links">
            <FaUserCircle className="cursor-pointer hover:text-gray-400 text-2xl" />
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
