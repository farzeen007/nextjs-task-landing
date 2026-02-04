import React from "react";
import DownlaodBtn from "../common/DownlaodBtn";
import Image from "next/image";

export default function LaunchOffer() {
  return (
    <section className="relative lg:mt-15">
      <div className="flex flex-col items-center justify-center overflow-hidden gap-5 app-container max-w-full px-4 sm:px-6 lg:max-w-4xl lg:px-0 mx-auto py-8 sm:py-10 lg:py-16 lg:h-181.75">
        <Image
          src="/common/circle-large.png"
          alt="background circle"
          width={1250}
          height={1250}
          className="absolute hidden lg:block inset-y-0"
          priority
        />
        <Image
          src="/common/circle-small.png"
          alt="background circle"
          width={932}
          height={932}
          className="absolute hidden lg:block"
          priority
        />
        <Image
          src="/common/doc.png"
          alt="background circle"
          width={100}
          height={100}
          className="absolute animate-bounce hidden lg:block top-0 left-1/4"
          priority
        />
        <Image
          src="/common/chat.png"
          alt="background circle"
          width={100}
          height={100}
          className="absolute animate-bounce hidden lg:block top-0 right-1/4 "
          priority
        />
        <Image
          src="/common/chat2.png"
          alt="background circle"
          width={100}
          height={100}
          className="absolute animate-bounce hidden lg:block bottom-1/3 left-1/8 "
          priority
        />
        <Image
          src="/common/like.png"
          alt="background circle"
          width={100}
          height={100}
          className="absolute hidden lg:block animate-bounce bottom-1/3 right-1/8 "
          priority
        />
        {/* bg circle */}
        <div className="lg:max-w-2xl z-100">
          <h5 className="uppercase font-medium text-sm sm:text-base leading-[1.7] tracking-normal text-center text-primary">
            Special Launch offer
          </h5>
          <div className="text-center mb-5">
            <div className="text-primary text-2xl sm:text-4xl md:text-5xl lg:text-[60px] leading-[1.2] sm:leading-[1.15] lg:leading-[1.1] tracking-[-0.02em] sm:tracking-[-0.025em] lg:tracking-[-0.03em] mb-5">
              Your journey to better health starts now
            </div>
            <p className="text-base sm:text-lg md:text-xl text-muted px-2 sm:px-0">
              Get 50% off your first 3 months when you start your trial today!
            </p>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 w-full">
            <DownlaodBtn src="/common/apple.png" title="apple" />
            <DownlaodBtn src="/common/playstore.png" title="playstore" />
          </div>
        </div>
      </div>
    </section>
  );
}
