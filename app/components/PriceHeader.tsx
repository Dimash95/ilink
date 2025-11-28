import Image from "next/image";

interface PriceHeaderProps {
  price: number;
  change: number;
}

export default function PriceHeader({ price, change }: PriceHeaderProps) {
  return (
    <div className="px-4 pt-6 pb-2 flex items-start justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-3xl font-bold mb-1">
          {price.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </h1>
        <p
          className={
            change >= 0 ? "text-green-500 text-lg" : "text-red-500 text-lg"
          }
        >
          {change >= 0 ? "+" : ""}
          {change.toFixed(1)}%
        </p>
      </div>

      <div className="flex gap-3">
        <button className="text-gray-600 p-2 rounded-lg bg-[#222222] cursor-pointer">
          <Image src="/heart.svg" alt="heart" width={20} height={20} />
        </button>
        <button className="text-gray-600 p-2 rounded-lg bg-[#222222] cursor-pointer">
          <Image src="/settings.svg" alt="settings" width={20} height={20} />
        </button>
      </div>
    </div>
  );
}
