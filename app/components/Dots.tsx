import { useState } from "react";

export default function Dots() {
  const [index, setIndex] = useState(0);

  const changeDot = (i: number) => {
    setIndex(i);
  };

  return (
    <div className="flex justify-center gap-2 mb-6 cursor-pointer">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full ${
            i === index ? "bg-[#ECBD75] w-8" : "bg-gray-700"
          }`}
          onClick={() => changeDot(i)}
        />
      ))}
    </div>
  );
}
