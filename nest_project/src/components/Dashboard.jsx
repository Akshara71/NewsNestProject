import React, { useState } from "react";
import newsData from "../data/newsData";
import NewsCard from "./NewsCard";

const Dashboard = ({ user, onLogout }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedNews, setSelectedNews] = useState(null);

  const categories = [
    "All",
    ...new Set(newsData.map((news) => news.category)),
  ];

  const filteredNews =
    selectedCategory === "All"
      ? newsData
      : newsData.filter((news) => news.category === selectedCategory);

  return (
    <div className="min-h-screen bg-cyan-50 p-6 w-full">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">
             Hey {user?.name || "User"}
          </h1>
          <p className="text-gray-600">
             {user?.locality || "Unknown"}
          </p>
        </div>

        <button
          onClick={onLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* CATEGORY */}
      <div className="flex gap-3 mb-6 flex-wrap">
        {categories.map((cat, index) => (
          <button
            key={index}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded ${
              selectedCategory === cat
                ? "bg-cyan-600 text-white"
                : "bg-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* NEWS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredNews.map((news) => (
          <div key={news.id} onClick={() => setSelectedNews(news)}>
            <NewsCard news={news} />
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedNews && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-[500px]">
            <h2 className="text-xl font-bold mb-2">
              {selectedNews.title}
            </h2>

            <img
              src={selectedNews.image}
              className="w-full h-48 object-cover mb-3"
            />

            <p className="text-gray-700">
              {selectedNews.content || selectedNews.description}
            </p>

            <button
              onClick={() => setSelectedNews(null)}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;