import Image from "next/image";
import React from "react";
import { cn } from "@/lib/utils";

const DownlaodBtn = ({ src, extraClass,title }) => {
  return (
    <button
      className={cn(
        "flex gap-2 items-center justify-center bg-white px-6 sm:px-7 py-3 sm:py-4 cursor-pointer border border-black/5 hover:border-black/20 rounded-xl",
        extraClass,
      )}
    >
      <Image width={20} height={22} alt={title} src={src} />
      <span className="text-sm sm:text-base lg:text-lg font-medium">
        Download
      </span>
    </button>
  );
};

export default DownlaodBtn;
