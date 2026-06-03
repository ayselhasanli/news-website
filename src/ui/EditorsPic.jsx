import React, { useState } from "react";
import star from "../assets/icons/star.svg";
import data from "../lib/mockData.json";
import img from "../assets/images/slider-card-1.png";

const EditorsPic = ({articles}) => {
  const [page, setPage] = useState(0);
  const editorsPicks = data.filter((news) => news.isEditorsPick === true);
  const currentNews =
    page === 0 ? articles.slice(0, 2) : articles.slice(2, 4);
  return (
    <div className="w-full py-8">
      <h2 className="text-lg font-bold flex items-center gap-3">
        Editor's Picks <img src={star} alt="" />
      </h2>

      <div className="grid grid-cols-12 gap-6 transition-all duration-500 py-5">
        {currentNews.slice(0,2).map((news) => {
          return (
            <div className=" col-span-6 gap-4">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-4">
                  <img src={news.urlToImage} alt="" />
                </div>
                <div className="col-span-8">
                  <h3 className="font-bold text-sm line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-xs text-gray-5pp line-clamp-2 mt-1">
                    {news.description}
                  </p>
                </div>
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
