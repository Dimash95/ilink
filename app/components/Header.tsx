import Image from "next/image";

export default function Header() {
  return (
    <div className="bg-[#2D2D2D]">
      <div className="max-w-md py-3 px-4 flex items-center justify-between mx-auto">
        <div className="flex items-center gap-3">
          <Image src="/more.svg" alt="more" width={20} height={20} />
          <Image
            src="/arrow-down.svg"
            alt="arrow-down"
            width={12}
            height={12}
          />
        </div>
        <h1 className="text-base font-medium">Mini App</h1>
        <button className="text-gray-400 text-xl">✕</button>
      </div>
    </div>
  );
}
