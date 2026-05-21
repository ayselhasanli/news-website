import React from "react";
import img from "../assets/images/card-1.png";
import heartIcon from "../assets/icons/heart.svg";
import shareIcon from "../assets/icons/share.svg";
import saveIcon from "../assets/icons/save.svg";


const NewsCard = ({data}) => {
  return (
    <div className="box-shadow">
      <div className="card-img">
        <img src={img} alt="" />
      </div>
      <div className="card-content py-3.5 px-6">
        <div className="font-semibold text-lg line-clamp-1">{data.title}</div>
        <div className="pt-4 line-clamp-2">{data.description}</div>
        <div className="grid grid-cols-12 pt-8">
          <div className="col-span-3">
            <span className="text-xs">{data.timeAgo}</span>
          </div>
          <div className="col-span-9">
            <span className="text-xs text-gray-500">
              By {data.author} | {data.readTime}
            </span>
          </div>
        </div>
      </div>
      <div className="card-nav border-t border-gray-200 py-5">
        <ul className="flex gap-7 justify-center items-center text-[10px]">
          <li className="flex gap-2 cursor-pointer">
            <img src={heartIcon} alt="" /> 28
          </li>
          <li className="flex gap-2 cursor-pointer">
            <img src={shareIcon} alt="" /> 72
          </li>
          <li className="cursor-pointer">
            <img src={saveIcon} alt="" />
          </li>
        </ul>
      </div>
    </div>
  );
};

export default NewsCard;
