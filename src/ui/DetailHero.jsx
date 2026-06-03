import React from "react";
import image from "../assets/images/detail-hero.png";

const DetailHero = () => {
  return (
    <div class="w-full bg-[#f1f2f3]">
      <p className=" text-[#0E1E32] py-16 px-4 text-[32px] md:text-[42px] font-serif max-w-3xl mx-auto leading-tight tracking-wide">
        John Lewis, civil rights giant, crosses infamous Selma bridge one final
        time
      </p>

      <div className=" container -mt-20 md:-mt-24">
        <div className="grid grid-cols-12">
          <div className="col-span-1"></div>

          <div className="col-span-11">
            <img src={image} alt="John Lewis" className="w-full h-auto block" />
          </div>
        </div>
        <div className="grid grid-cols-12 py-3">
          <div className="col-span-1"></div>
          <div className="col-span-1">
            <span className="text-xs">2 hours ago</span>
          </div>
          <div className="col-span-7">
            <span className="text-xs text-gray-500">
              By Lucy Hiddleston | 4min read
            </span>
          </div>

          <div className="col-span-3">
            <div className="font-semibold text-lg ml-10">
              Recommended for you
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default DetailHero;
