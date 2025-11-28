"use client";

import { useState } from "react";
import Image from "next/image";

export default function Connect() {
  const [connected, setConnected] = useState(false);

  const handleConnect = () => {
    setTimeout(() => {
      setConnected(true);
    }, 1000);
  };

  return (
    <div className="flex items-center justify-between p-4">
      <div className="flex items-center gap-2 px-4 py-2 bg-[#2D2D2D] rounded-lg">
        <Image src="/bitcoin.svg" alt="bitcoin" width={24} height={24} />
        <span className="text-xs">BTCDEGEN/USDC</span>
        <span className="text-xs text-gray-500">100x</span>
        <Image src="/arrow-down.svg" alt="arrow-down" width={12} height={12} />
      </div>

      {!connected ? (
        <button
          onClick={handleConnect}
          className="bg-linear-to-b from-[#4A5C3F] to-[#5C4F1F] px-4 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
        >
          <span className="text-transparent bg-clip-text bg-linear-to-b from-[#B8E6A0] to-[#E8D678]">
            Connect Wallet
          </span>
        </button>
      ) : (
        <div className="flex items-center">
          <div className="flex items-center gap-2 border border-[#2D2D2D] px-3 py-2 rounded-l-lg">
            <Image src="/usdc.svg" alt="usdc" width={20} height={20} />
            <span className="text-sm">15,000.00</span>
            <Image
              src="/arrow-down.svg"
              alt="arrow-down"
              width={12}
              height={12}
            />
          </div>
          <div className="flex items-center justify-center w-9 h-9 bg-linear-to-br from-yellow-400 to-green-400 rounded-r-lg">
            <Image src="/wallet.svg" alt="heart" width={16} height={16} />
          </div>
        </div>
      )}
    </div>
  );
}
