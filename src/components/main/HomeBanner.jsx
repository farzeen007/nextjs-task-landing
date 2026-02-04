"use client";
import { useAdmin } from "@/app/Providers/AdminContext";
import Image from "next/image";
import React, { useRef, useState } from "react";
import { EditContent } from "../contentUpdate/EditContent";
import DownlaodBtn from "../common/DownlaodBtn";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function HomeBanner({ hero }) {
  const scrollScetionRef = useRef(null);
  const imageLeftRef = useRef(null);
  const imageMidRef = useRef(null);
  const imageRightRef = useRef(null);
  const { isAdmin } = useAdmin();
  const [loadedCount, setLoadedCount] = useState(0);

  useGSAP(() => {
    const titleSplit = SplitText.create("h1.split-text", {
      type: "chars",
    });

    const textSplit = SplitText.create(".split-text:not(h1)", {
      type: "words",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollScetionRef.current,
        start: "10% top",
      },
      defaults: {
        ease: "power4.out",
      },
    });

    tl.from(titleSplit.chars, {
      y: 80,
      opacity: 0,
      duration: 0.6,
      stagger: 0.03,
    }).from(
      textSplit.words,
      {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
      },
      "-=0.2",
    );

    return () => {
      titleSplit.revert();
      textSplit.revert();
      ScrollTrigger.kill();
    };
  }, []);

  useGSAP(() => {
    const totalImages = 3;
    if (loadedCount !== totalImages) return;
    const tl = gsap.timeline({
      defaults: {
        ease: "power4.out",
        duration: 1.2,
        transformPerspective: 500,
        force3D: true,
      },
    });
    tl.from(
      imageLeftRef.current,
      {
        y: -60,
        rotateY: 50,
        opacity: 0,
        scale: 0.95,
      },
      0,
    )
      .from(
        imageMidRef.current,
        {
          y: -100,
          rotateX: 12,
          opacity: 0,
          scale: 0.95,
        },
        0.12,
      )
      .from(
        imageRightRef.current,
        {
          y: -60,
          rotateY: -50,
          opacity: 0,
          scale: 0.95,
        },
        0,
      );
    return () => tl.kill();
  }, [loadedCount]);

  const onLoad = () => {
    setLoadedCount((prevCount) => prevCount + 1);
  };

  return (
    <section
      className="bg-main-bg py-10 sm:py-12 lg:py-15"
      ref={scrollScetionRef}
    >
      <div className="app-container">
        <div className="flex items-center justify-center mb-10">
          <div
            ref={imageLeftRef}
            className="relative w-[20%] sm:w-[20%] lg:w-69.5 aspect-278/317 scroll-image shrink-0                 "
          >
            <div className="absolute inset-10 rounded-lg blur-[100px] bg-[#70D9FF] opacity-70"></div>
            <Image
              src="/common/banner-left.png"
              fill
              className="w-full h-auto object-contain"
              alt="ai healthcoach"
              onLoad={onLoad}
            />
          </div>
          <div
            ref={imageMidRef}
            className="relative w-[30%] sm:w-[30%] md:w-2xs lg:w-xs aspect-512/577 shrink-0  scroll-image z-10"
          >
            <Image
              src="/common/banner-mid.png"
              fill
              className="w-full h-auto object-contain"
              alt="ai healthcoach"
              onLoad={onLoad}
            />
          </div>
          <div
            ref={imageRightRef}
            className="relative w-[20%] sm:w-[20%] lg:w-69.5 aspect-278/317 shrink-0 scroll-image drop-shadow-"
          >
            <div className="absolute inset-10 rounded-lg blur-[100px] bg-[#FFE5AA] opacity-70"></div>
            <Image
              src="/common/banner-right.png"
              fill
              className="w-full h-auto object-contain"
              alt="ai healthcoach"
              onLoad={onLoad}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:gap-5 items-center w-full max-w-145 mx-auto text-center px-4 sm:px-6">
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 w-full ">
          <div className="relative w-20 sm:w-28 lg:w-31 aspect-124/48 shrink-0 text-primary-text">
            <Image
              src="/common/customers.png"
              fill
              className="object-contain"
              
              alt="customers"
            />
          </div>
          <p className="text-sm sm:text-lg lg:text-2xl font-bold split-text">
            59,182
          </p>
          <p className="text-xs sm:text-sm lg:text-base split-text">
            Happy Users
          </p>
        </div>
        <h1 className="text-xl sm:text-3xl lg:text-[50px] text-primary-text leading-tight split-text">
          {hero?.title}
          {isAdmin && (
            <EditContent
              currentData={hero?.title}
              title="Edit Title"
              keyPath="hero.title"
            />
          )}
        </h1>
        <div className="text-light-text text-sm sm:text-base lg:text-lg max-w-125 split-text">
          {hero?.subtitle}
          {isAdmin && (
            <EditContent
              currentData={hero?.subtitle}
              title="Edit Subtitle"
              keyPath="hero.subtitle"
            />
          )}
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 w-full">
          <DownlaodBtn src="/common/apple.png" title="apple" />
          <DownlaodBtn src="/common/playstore.png" title="playstore" />
        </div>
      </div>
    </section>
  );
}
