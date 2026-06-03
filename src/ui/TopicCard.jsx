import React from "react";
import img from "../assets/images/card-1.png";
import heartIcon from "../assets/icons/heart.svg";
import shareIcon from "../assets/icons/share.svg";
import saveIcon from "../assets/icons/save.svg";


const TopicCard = ({data}) => {
  return (
    <div className="box-shadow">
      <div className="card-img">
        <img className="h-[200px] w-full object-fit" src={img} alt="" />
      </div>
      <div className="card-content py-3.5 px-6">
        <div className="font-semibold text-base line-clamp-3">{data.title}</div>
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

export default TopicCard;
