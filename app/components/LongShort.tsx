import Image from "next/image";

export default function LongShort() {
  return (
    <div className="px-4 pb-24 bg-[#1e1e1e] border-t border-t-[#2D2D2D] rounded-xl">
      <div className=" p-4 mb-4 flex items-center justify-between text-xs">
        <span className="text-gray-400">Position details</span>
        <div className="flex gap-2">
          <span className="py-2 px-4 bg-[#2D2D2D] rounded-xl">Margin $10</span>
          <span className="py-2 px-4 bg-[#2D2D2D] rounded-xl">
            Leverage 10x
          </span>
          <Image
            src="/arrow-down.svg"
            alt="arrow-down"
            width={14}
            height={14}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 ">
        <button className="bg-[#2a342c] text-[#97fca6] py-3 rounded-xl font-bold text-sm">
          Long
        </button>
        <button className="bg-[#352421] text-[#ff583a] py-3 rounded-xl font-bold text-sm">
          Short
        </button>
      </div>
    </div>
  );
}
