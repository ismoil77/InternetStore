// PageNotFound.jsx
import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-center px-4">
      <h1 className="text-[8rem] font-bold text-[#db4444] animate-pulse">
        404
      </h1>
      <p className="text-2xl md:text-3xl font-semibold text-[#db4444] mb-6 animate-bounce">
        Page Not Found
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-[#db4444] text-white rounded-lg shadow-lg hover:bg-red-600 transition-all duration-300 animate-pulse"
      >
        Go Home
      </Link>
      <div className="mt-10">
        <svg
          className="w-40 h-40 mx-auto animate-spin-slow text-[#db4444]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 4v4m0 8v4m8-8h-4M4 12H8m8.364-4.364l-2.828 2.828M7.464 16.536l2.828-2.828M16.536 16.536l-2.828-2.828M7.464 7.464l2.828 2.828"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default NotFound;
