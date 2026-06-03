import React from "react";
import img from "../assets/images/card-1.png";
import heartIcon from "../assets/icons/heart.svg";
import shareIcon from "../assets/icons/share.svg";
import saveIcon from "../assets/icons/save.svg";
import heartOutlineIcon from "../assets/icons/heartOutline.svg"
import { timeAgo, formatDate } from "../utils/dateUtils";
import { useState } from "react";
import { Link } from "react-router";

const NewsCard = ({ data }) => {
  const savedNews = localStorage.getItem("liked");
  const list = savedNews ? JSON.parse(savedNews) : [];
  const [liked, setLiked] = useState(list.includes(data.url));

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const saved = localStorage.getItem("liked");
    const list = saved ? JSON.parse(saved) : [];

    if (liked) {
      const newList = [];
      for (let i = 0; i < list.length; i++) {
        if (list[i] !== data.url) {
          newList.push(list[i]);
        }
      }
      localStorage.setItem("liked", JSON.stringify(newList));
    } else {
      list.push(data.url);
      localStorage.setItem("liked", JSON.stringify(list));
    }

    setLiked(!liked);
  };

  return (
    <Link
      to={`/news/${encodeURIComponent(data.url)}`}
      state={{ article: data }}
      className="..."
    >
      <div className="box-shadow h-full">
        <div className="card-img">
          <img
            className="w-full h-52 object-cover"
            src={data.urlToImage}
            alt=""
          />
        </div>
        <div className="card-content py-3.5 px-6">
          <div className="font-semibold text-lg line-clamp-1">{data.title}</div>
          <div className="pt-4 line-clamp-1">{data.description}</div>
          <div className="grid grid-cols-12 pt-8">
            <div className="col-span-3">
              <span className="text-xs">{timeAgo(data.publishedAt)}</span>
            </div>
            <div className="col-span-9">
              <span className="text-xs text-gray-500">
                By {data.author} | {formatDate(data.publishedAt)}
              </span>
            </div>
          </div>
        </div>
        <div className="card-nav border-t border-gray-200 py-5">
          <ul className="flex gap-7 justify-center items-center text-[10px]">
            <li className="flex gap-2 cursor-pointer">
              <button onClick={handleLike}>
                {liked === true ? (
                  <img src={heartIcon} alt="liked" width={20} height={20} />
                ) : (
                  <img
                    src={heartOutlineIcon}
                    alt="liked"
                    width={20}
                    height={20}
                  />
                )}
              </button>{" "}
              28
            </li>
            <li className="flex gap-2 cursor-pointer">
              <img src={shareIcon} alt="" /> 72
            </li>
            <li className="cursor-pointer">
              <img src={saveIcon} alt="" />
            </li>
          </ul>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;
