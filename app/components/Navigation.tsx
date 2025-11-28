import Image from "next/image";

export default function Navigation() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#1e1e1e]">
      <div className="max-w-md mx-auto flex justify-around py-3 px-4">
        <button className="flex flex-col items-center gap-1.5 min-w-[60px]">
          <Image src="/trade.svg" alt="trade" width={20} height={20} />
          <span className="text-xs text-white font-medium">Trade</span>
        </button>

        <button className="flex flex-col items-center gap-1.5 min-w-[60px]">
          <Image src="/positions.svg" alt="positions" width={20} height={20} />
          <span className="text-xs text-gray-500">Positions</span>
        </button>

        <button className="flex flex-col items-center gap-1.5 min-w-[60px] relative">
          <Image src="/rewards.svg" alt="rewards" width={15} height={20} />
          <span className="text-xs text-gray-500">Rewards</span>
          <span className="absolute -top-7 left-8 bg-[#473f2f] text-[#ecbd74] text-[9px] px-1.5 py-0.5 rounded-xl font-bold">
            345.29k
          </span>
        </button>

        <button className="flex flex-col items-center gap-1.5 min-w-[60px]">
          <Image src="/profile.svg" alt="profile" width={20} height={20} />
          <span className="text-xs text-gray-500">Profile</span>
        </button>
      </div>
    </div>
  );
}
