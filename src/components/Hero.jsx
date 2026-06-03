import React from "react";
import heroImg from "../assets/images/hero.png";
import heartIcon from "../assets/icons/heart.svg";
import shareIcon from "../assets/icons/share.svg";
import saveIcon from "../assets/icons/save.svg";

const Hero = ({ articles, handleLike, liked }) => {
  if (!articles || articles.length === 0) return null;
  return (
    <>
      <div className="grid grid-cols-12 container py-[32px] ">
        <div className="col-span-6">
          <img src={articles[0].urlToImage} alt="" />
        </div>
        <div className="col-span-1"></div>
        <div className="col-span-5 flex items-center">
          <div className="hero-content">
            <div className="flex justify-between ">
              <p className="text-xs font-semibold text-red-600">Trending</p>

              <ul className="flex gap-5">
                <li>
                  <img className="cursor-pointer" src={heartIcon} alt="" />
                </li>
                <li>
                  <img className="cursor-pointer" src={shareIcon} alt="" />
                </li>
                <li>
                  <img className="cursor-pointer" src={saveIcon} alt="" />
                </li>
              </ul>
            </div>

            <h1 className="font-bold text-3xl py-4">
              Cake meme reflects coronavirus absurdity in a world where nothing
              is what it seems
            </h1>

            <p>
              Earlier this month, a viral video depicting hyper-realistic cakes
              as everyday items had folks on social media double-guessing every
              other post, and sometimes even their own realities, effectively
              launching the next meme : “Is this real or is this cake?”
            </p>

            <div className="grid grid-cols-12 py-8">
              <div className="col-span-3">
                <span className="text-xs">2 hours ago</span>
              </div>
              <div className="col-span-9">
                <span className="text-xs text-gray-500">
                  By Lucy Hiddleston | 4min read
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
