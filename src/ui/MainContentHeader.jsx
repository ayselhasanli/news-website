import React from 'react'
import menuIcon from "../assets/icons/card-menu.svg";


const MainContentHeader = () => {
  return (
    <div className="bg-white p-3.5 flex justify-between">
      <ul className="flex gap-10">
        <li>
          <span className="font-semibold text-lg">Latest Stories</span>
        </li>
        <li>
          <span className="font-semibold text-lg">Think</span>
        </li>
        <li>
          <span className="font-semibold text-lg">Health</span>
        </li>
      </ul>

      <div>
        <img src={menuIcon} alt="" />
      </div>
    </div>
  );
}

export default MainContentHeader
