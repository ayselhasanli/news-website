import React from "react";
import MainContentHeader from "../ui/MainContentHeader";
import NewsCard from "../ui/NewsCard";
import news from "../lib/mockData.json"
import SideBar from "../ui/SideBar";
import EditorsPic from "../ui/EditorsPic";

const MainContent = () => {
  return (
    <div className="container py-10">
      <div className="grid grid-cols-12 gap-20">
        <div className="col-span-9">
          <MainContentHeader />

          <div className="grid grid-cols-12 gap-10 pt-2">
            {news.slice(0, 4).map((data) => {
              return (
                <div className="col-span-6">
                  <NewsCard data={data} />
                </div>
              );
            })}
          </div>

          <div className="flex justify-center py-10 ">
            <button className="border-red-700 py-5 px-16 border-1 cursor-pointer">
              <span className="text-red-600 font-medium text-sm">
                VIEW MORE
              </span>
            </button>
          </div>
        </div>
        <div className="col-span-3">
          <SideBar/>
        </div>
      </div>
      <EditorsPic/>
    </div>
  );
};

export default MainContent;
