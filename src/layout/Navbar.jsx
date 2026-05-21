import React from "react";
import logo from "../assets/icons/logo.svg";
import nextIcon from "../assets/icons/next.svg";
import userIcon from "../assets/icons/user.svg";
import searchIcon from "../assets/icons/search.svg";
import menuIcon from "../assets/icons/menu.svg";

const Navbar = () => {
  return (
    <div className="bg-white">
      <div className="flex justify-between container items-center py-[14px]">
        <div className="logo">
          <img className="cursor-pointer" src={logo} alt="" />
        </div>
        <div className="nav-menu">
          <ul className="flex gap-13 items-center">
            <li className="cursor-pointer">Corona Update</li>
            <li className="cursor-pointer">Politics</li>
            <li className="cursor-pointer">Business</li>
            <li className="cursor-pointer">Sports</li>
            <li className="cursor-pointer">World</li>
            <li className="cursor-pointer">Travel</li>
            <li className="cursor-pointer">Podcasts</li>
            <li>
              <img className="cursor-pointer" src={nextIcon} alt="" />
            </li>
          </ul>
        </div>
        <div className="user-navigation">
          <ul className="flex gap-10">
            <li>
              <img className="cursor-pointer" src={userIcon} alt="" />
            </li>
            <li>
              <img className="cursor-pointer" src={searchIcon} alt="" />
            </li>
            <li>
              <img className="cursor-pointer" src={menuIcon} alt="" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
