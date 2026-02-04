// components/LogoLoop.js
import Image from "next/image";
import React from "react";

export default function LogoLoop({ logos }) {
  return (
    <div className="overflow-hidden relative w-full py-3 lg:py-10">
      <div className="flex  items-center gap-3 lg:gap-8 animate-scroll whitespace-nowrap">
        {logos.concat(logos).map((logo, index) => (
          <div key={index} className="shrink-0 w-25 h-10 lg:w-32 lg:h-16 mx-4 relative">
            <Image
              src={logo}
              alt={`Logo ${index}`}
              fill
              className="object-contain"
              preload
            />
          </div>
        ))}
      </div>
    </div>
  );
}
