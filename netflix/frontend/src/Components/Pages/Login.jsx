// src/Components/LoginRegister.jsx
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuthStore } from "../../useAuthStore"; // ✅ Zustand store
import { useNavigate } from "react-router-dom";

import {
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

const animalOptions = [
  { id: 1, icon: <FaCat size={40} /> },
  { id: 2, icon: <FaDog size={40} /> },
  { id: 3, icon: <FaFish size={40} /> },
  { id: 4, icon: <FaFrog size={40} /> },
  { id: 5, icon: <FaHorse size={40} /> },
  { id: 6, icon: <FaCrow size={40} /> },
  { id: 7, icon: <FaDragon size={40} /> },
  { id: 8, icon: <FaHippo size={40} /> },
  { id: 9, icon: <FaSpider size={40} /> },
  { id: 10, icon: <FaKiwiBird size={40} /> },
];

const Login = () => {
  const [isLogin, setIsLogin] = useState(true); // ✅ fix naming (was conflicting with store)
  const [selectedAnimal, setSelectedAnimal] = useState(animalOptions[0].id);
  const navigate = useNavigate();
  const { register: registerUser, login, currentUser } = useAuthStore();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();

  useEffect(() => {
    if (currentUser) {
      navigate("/home");
    }
  });
  const password = watch("password");

  // ✅ Zustand store functions

  const onSubmit = (data) => {
    const finalData = { ...data, profileIcon: selectedAnimal };

    if (isLogin) {
      // LOGIN
      const success = login(data.email, data.password);
      if (!success) {
        alert("❌ Invalid credentials");
      } else {
        navigate("/home");
      }
    } else {
      // REGISTER
      registerUser(finalData);
      alert("✅ Registration successful! You can now log in.");
      setIsLogin(true);
      navigate("/home");
    }

    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-300 to-purple-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8 animate-fadeIn">
        <h2 className="text-3xl font-extrabold text-center mb-6 text-gray-800">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {!isLogin && (
            <>
              {/* Avatar Selection */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">
                  Choose Your Avatar
                </label>
                <div className="grid grid-cols-5 gap-4">
                  {animalOptions.map((animal) => (
                    <div
                      key={animal.id}
                      onClick={() => setSelectedAnimal(animal.id)}
                      className={`cursor-pointer p-2 rounded-lg flex items-center justify-center border-2 ${
                        selectedAnimal === animal.id
                          ? "border-blue-500"
                          : "border-gray-200"
                      } hover:border-blue-400 transition`}
                    >
                      {animal.icon}
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block mb-1 font-medium">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  {...register("fullName", {
                    required: "Full name is required",
                  })}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.fullName.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              placeholder="example@mail.com"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" },
              })}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {!isLogin && (
            <div>
              <label className="block mb-1 font-medium">Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm password"
                {...register("confirmPassword", {
                  required: "Confirm your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-purple-500 to-blue-500 hover:from-blue-500 hover:to-purple-500 shadow-lg transition-all"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="text-center mt-5 text-gray-500">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-purple-500 font-semibold cursor-pointer hover:underline"
          >
            {isLogin ? "Register" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
