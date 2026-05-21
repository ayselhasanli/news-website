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
          <img src={logo} alt="" />
        </div>
        <div className="nav-menu">
          <ul className="flex gap-13 items-center">
            <li>Corona Update</li>
            <li>Politics</li>
            <li>Business</li>
            <li>Sports</li>
            <li>World</li>
            <li>Travel</li>
            <li>Podcasts</li>
            <li>
              <img src={nextIcon} alt="" />
            </li>
          </ul>
        </div>
        <div className="user-navigation">
          <ul className="flex gap-10">
            <li>
              <img src={userIcon} alt="" />
            </li>
            <li>
              <img src={searchIcon} alt="" />
            </li>
            <li>
              <img src={menuIcon} alt="" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
