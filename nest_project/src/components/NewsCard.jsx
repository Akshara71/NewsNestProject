import React from "react";

const NewsCard = ({ news }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition cursor-pointer">
      
      <img
        src={news.image}
        alt={news.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="font-bold text-lg">{news.title}</h2>

        <p className="text-sm text-gray-600 mt-2">
          {news.description}
        </p>
      </div>

    </div>
  );
};

export default NewsCard;