import React from "react";
import liveImg from "../assets/icons/live-icon.jpg";
import img from "../assets/images/contact.png";

const SideBar = () => {
  return (
    <div>
      <ul className="flex gap-3">
        <li>
          <span className="text-red-600 font-semibold">Live</span>
        </li>
        <li>
          <img className="w-[26px] h-[26px]" src={liveImg} alt="" />
        </li>
      </ul>

      <div className="pt-6 pb-4">
        <img src={img} alt="" />
      </div>

      <span className="font-bold text-lg">
        Beloved Arizona coach loses battle with coronavirus
      </span>

      <div className="pt-11">
        <div className="font-semibold text-lg">Location News</div>
      </div>

      <div className="bg-white py-7 px-5 mt-4">
        <span className="text-sm">Get Location specific News</span>

        <div className="py-4">
          <form action="">
            <input
              type="text"
              className="w-full border border-gray-300 bg-transparent px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-gray-500"
              placeholder="Enter your location"
            />

            <button className="bg-red-800 py-3 px-5 mt-5 cursor-pointer">
              <span className="text-white tracking-[1.6px] text-sm font-medium">
                SUBMIT
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
