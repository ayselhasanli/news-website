import React from "react";

const Banner = () => {
  return (
    <div className="flex items-center justify-center gap-[60px] py-4 bg-red-600 text-white">
      <div>
        {" "}
        <button className="bg-white text-red-600 p-[16px]">Breaking News</button>
      </div>

      <div>
        <span>Kanye West says he's running for president in 2020.</span>
      </div>
    </div>
  );
};

export default Banner;
