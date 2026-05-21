import React, { useState } from "react";
import star from "../assets/icons/star.svg";
import data from "../lib/mockData.json";
import img from "../assets/images/slider-card-1.png";

const EditorsPic = () => {
  const [page, setPage] = useState(0);
  const editorsPicks = data.filter((news) => news.isEditorsPick === true);
  const currentNews =
    page === 0 ? editorsPicks.slice(0, 2) : editorsPicks.slice(2, 4);
  return (
    <div className="w-full py-8">
      <h2 className="text-lg font-bold flex items-center gap-3">
        Editor's Picks <img src={star} alt="" />
      </h2>

      <div className="grid grid-cols-12 gap-6 transition-all duration-500 py-5">
        {currentNews.map((news) => {
          return (
            <div className="flex col-span-6 gap-4">
              <img className="flex-1" src={img} alt="" />
              <div className="flex-2">
                <h3 className="font-bold text-sm line-clamp-2">{news.title}</h3>
                <p className="text-xs text-gray-5pp line-clamp-2 mt-1">
                  {news.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center gap-2 mt-6">
        <button
          onClick={() => setPage(0)}
          className={`h-1 rounded-full transition-all ${page === 0 ? "w-6 bg-[#a82315]" : "w-3 bg-gray-300"}`}
        />
        <button
          onClick={() => setPage(1)}
          className={`h-1 rounded-full transition-all ${page === 1 ? "w-6 bg-[#a82315]" : "w-3 bg-gray-300"}`}
        />
      </div>
    </div>
  );
};

export default EditorsPic;
