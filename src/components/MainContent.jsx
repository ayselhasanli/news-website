import React from "react";
import MainContentHeader from "../ui/MainContentHeader";
import NewsCard from "../ui/NewsCard";
import news from "../lib/mockData.json";
import SideBar from "../ui/SideBar";
import EditorsPic from "../ui/EditorsPic";
import { useState } from "react";

const MainContent = ({ articles }) => {
  const [visible, setVisible] = useState(4);

  const handleViewMore = () => {
    setVisible((prev) => prev + 2);
  };

  return (
    <div className="container py-10">
      <div className="grid grid-cols-12 gap-20">
        <div className="col-span-9">
          <MainContentHeader />

          <div className="grid grid-cols-12 gap-10 pt-2 items-stretch">
            {articles.slice(0, visible).map((data, i) => {
              return (
                <div className="col-span-6">
                  <NewsCard key={i} data={data} />
                </div>
              );
            })}
          </div>
          {visible < articles.length && (
            <div className="flex justify-center py-10 ">
              <button
                onClick={handleViewMore}
                className="border-red-700 py-5 px-16 border-1 cursor-pointer"
              >
                <span className="text-red-600 font-medium text-sm">
                  VIEW MORE
                </span>
              </button>
            </div>
          )}
        </div>
        <div className="col-span-3">
          <SideBar />
        </div>
      </div>
      <EditorsPic articles={articles} />
    </div>
  );
};

export default MainContent;
