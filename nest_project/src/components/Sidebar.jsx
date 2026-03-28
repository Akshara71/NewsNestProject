import React from "react";

const categories = ["All", "Technology", "Business", "Politics", "Science"];

const Sidebar = ({ setSelectedCategory }) => {
  return (
    <div className="w-60 bg-white shadow-md p-4">
      <h2 className="text-xl font-semibold mb-4">Categories</h2>

      {categories.map((cat, index) => (
        <p
          key={index}
          onClick={() => setSelectedCategory(cat)}
          className="cursor-pointer p-2 rounded-md hover:bg-cyan-100 transition"
        >
          {cat}
        </p>
      ))}
    </div>
  );
};

export default Sidebar;