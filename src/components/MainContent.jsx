import React from "react";
import MainContentHeader from "../ui/MainContentHeader";
import NewsCard from "../ui/NewsCard";
import news from "../lib/mockData.json"

const MainContent = () => {
  return (
    <div className="container py-10">
      <div className="grid grid-cols-12">
        <div className="col-span-9">
          <MainContentHeader />

          <div className="grid grid-cols-12 gap-10 pt-2">
            {news.slice(0,4).map((data) => {
              return(<div className="col-span-6">
                <NewsCard data={data} />
              </div>)
            })}
          </div>
        </div>
        <div className="col-span-3">
          
        </div>
      </div>
    </div>
  );
};

export default MainContent;
