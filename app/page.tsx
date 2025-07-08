"use client";

import { useState } from "react";

export default function Home() {
  const [textSize, setTextSize] = useState<number>(50);
  const [yesClicked, setYesClicked] = useState<boolean>(false);

  return (
    <div className="w-screen flex flex-col items-center justify-center h-screen gap-20">
      <div className={`${yesClicked ? "hidden" : "block"}`}>
        Would you like to apologize ,when we met ?
      </div>
      <div
        className={`${!yesClicked ? "hidden" : "block"} text-4xl text-center`}
      >
        Yessss, I knewww you would say that !!! <br />
        <span className="text-sm text-gray-600">
          im tired cause of u, mini asshole.
        </span>
      </div>
      <div className={`${yesClicked ? "hidden" : "block"} flex gap-10`}>
        <button
          onClick={() => {
            setYesClicked(true);
          }}
          style={{ fontSize: `${textSize}px` }}
          className={`rounded-3xl p-4 cursor-pointer    shadow-inner bg-green-700 
             font-bold text-white hover:bg-green-800   
             
            `}
        >
          Yes
        </button>
        <button
          onClick={() => {
            setTextSize((prevSize) => {
              return prevSize + 100;
            });
          }}
          className="rounded-3xl !p-4 w-28 h-28 cursor-pointer text-3xl  bg-red-700 hover:bg-red-800  "
        >
          No
        </button>
      </div>
    </div>
  );
}
