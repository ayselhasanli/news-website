import React from "react";

const ActionBar = () => {
  return (
    <div className="flex flex-col items-center  ">
      <p className="text-[13px] font-medium max-w-[63px] pb-3 text-gray-800">
        See more like this?
      </p>
      <div className="flex items-center justify-center gap-2 mt-2 pb-15">
        <span className="w-3 h-3 rounded-full bg-[#15C36F] inline-block" />
        <span className="text-gray-300">|</span>
        <span className="w-3 h-3 rounded-full bg-[#EB681E] inline-block" />
      </div>

      <div className="flex flex-col items-center gap-1 pb-6 ">
        <span className="text-red-500 text-2xl">♥</span>
        <span className="text-sm text-gray-700">28</span>
      </div>

      <div className="flex flex-col items-center gap-1 pb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-gray-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
        <span className="text-sm text-gray-700">21</span>
      </div>

      <div className="flex flex-col items-center pb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-gray-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
          />
        </svg>
      </div>

      <div className="flex flex-col items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-gray-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4.5L5 21V5z"
          />
        </svg>
      </div>
    </div>
  );
}


export default ActionBar