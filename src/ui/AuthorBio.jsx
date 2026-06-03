import React from "react";
import img from "../assets/images/authorbio.png";
import twitterIcon from "../assets/icons/twitter-red.svg";

const AuthorBio = () => {
  return (
    <div className="pt-8 grid grid-cols-12">
      <div className="col-span-1">
        <img className="rounded-full" src={img} alt="" />
      </div>

      <div className="col-span-9">
        <div className="px-5 max-w-[400px]">
          <p className="font-bold text-[15px] text-[#2a2a2a] ">Author</p>
          <p className="font-bold text-xl pt-1 pb-3">Caroline Casey</p>
          <p>
            Caroline Casey is an award-winning social activist and founder of{" "}
            <span className="text-red-700">The Valuable 500</span>, a global
            movement aimed at getting 500 companies to commit to disability
            inclusion.{" "}
          </p>
        </div>
      </div>

      <div className="col-span-2">
        <button className="border-1 border-red-300 uppercase flex items-center p-3 gap-4 cursor-pointer tracking-[1.6px]">
          <img src={twitterIcon} alt="" />
          <span className="text-sm text-red-700 font-medium">FOLLOW</span>
        </button>
      </div>
    </div>
  );
};

export default AuthorBio;
