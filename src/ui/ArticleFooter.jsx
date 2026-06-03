import React from "react";
import heartIcon from "../assets/icons/heart.svg";
import commentIcon from "../assets/icons/comment.svg";
import shareIcon from "../assets/icons/share.svg";
import saveIcon from "../assets/icons/save.svg";
import moreIcon from "../assets/icons/more.svg";

const ArticleFooter = () => {
  return (
    <div className="border-b-1 border-[#2A2A2A]">
      <div className="pt-12 pb-10">
        <div className="flex gap-5">
          <div className="rounded-2xl flex items-center justify-center w-[100px] h-[30px] bg-[#F6DDDC] text-[#C31815] text-center">
            <p>NBCBLK</p>
          </div>
          <div className="rounded-2xl flex items-center justify-center w-[100px] h-[30px] bg-[#F6DDDC] text-[#C31815] text-center">
            <p>TRENDING</p>
          </div>
          <div className="rounded-2xl flex items-center justify-center w-[100px] h-[30px] bg-[#F6DDDC] text-[#C31815] text-center">
            <p>LEWIS</p>
          </div>
          <div className="rounded-2xl flex items-center justify-center w-[100px] h-[30px] bg-[#F6DDDC] text-[#C31815] text-center">
            <p>FREEBIE</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <ul className="flex gap-10">
          <li>
            <div className="flex gap-3 items-center">
              <img className="h-[26px] w-[26px]" src={heartIcon} alt="" />
              <span className="text-[10px] font-medium">28</span>
            </div>
          </li>
          <li>
            <div className="flex gap-3 items-center">
              <img className="h-[26px] w-[26px]" src={commentIcon} alt="" />
              <span className="text-[10px] font-medium">21 responses</span>
            </div>
          </li>
        </ul>

        <ul className="flex gap-8 items-center pb-6">
          <li>
            <div className="flex items-center gap-2">
              <img src={shareIcon} alt="" />
              <span className="text-[10px]">17</span>
            </div>
          </li>
          <li>
            <img src={saveIcon} alt="" />
          </li>
          <li>
            <img src={moreIcon} alt="" />
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ArticleFooter;
