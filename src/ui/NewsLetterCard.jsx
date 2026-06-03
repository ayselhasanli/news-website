import React from "react";
import letterIcon from "../assets/icons/letter.svg";

const NewsLetterCard = () => {
  return (
    <div className="bg-white p-9 mt-12 border-black border-t-4">
      <p className="text-lg font-semibold">
        Sign up for The NBC News Newsletter
      </p>
      <p className="text-[#2A2A2A] text-xs pt-2 pb-3">By Caroline Casey</p>
      <p>
        A weekly, ad-free newsletter that helps 786,000+ readers stay in the
        know, be productive, and think more critically about the world. Take a
        look
      </p>
      <button className="flex bg-[#C31815] text-white items-center p-3 gap-4 text-sm mt-6 cursor-pointer">
        <img src={letterIcon} alt="" />{" "}
        <span className="tracking-[1.6px]">GET THIS NEWSLETTER</span>
      </button>
    </div>
  );
};

export default NewsLetterCard;
