import React from "react";

const Navbar = () => {
  return (
    <div className="w-full bg-gradient-to-r from-blue-700 via-cyan-600 to-cyan-400 p-4 text-white flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">📰 NewsNest</h1>
      <button className="bg-white text-blue-700 px-4 py-2 rounded-full font-medium hover:opacity-90 transition">
        Logout
      </button>
    </div>
  );
};

export default Navbar;