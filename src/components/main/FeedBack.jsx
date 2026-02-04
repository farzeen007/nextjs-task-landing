"use client";
import { useAdmin } from "@/app/Providers/AdminContext";
import Image from "next/image";
import React, { useState } from "react";
import { EditContent } from "../contentUpdate/EditContent";

export default function FeedBack({ feedbackData }) {
  return (
    <div className="bg-background-third">
      <section className="app-container max-w-full lg:max-w-4xl mx-auto py-10 lg:py-15 px-4 sm:px-6 lg:px-0">
        <div className="max-w-full lg:max-w-120.5 mx-auto mb-6">
          <h2 className="text-primary font-semibold text-xl sm:text-2xl lg:text-[48px] leading-[120%] tracking-[-0.02em] text-center mb-3 sm:mb-5">
            Our Users Feel the Transformation
          </h2>
          <p className="text-base sm:text-lg leading-[160%] tracking-[-0.012em] text-center text-muted">
            Real Stories from People Empowered by Personalized Wellness
          </p>
        </div>

        <FeedbackSlider feedbackData={feedbackData} />
      </section>
    </div>
  );
}

const FeedbackSlider = ({ feedbackData }) => {
  const { isAdmin } = useAdmin();
  const [activeReview, setActiveReview] = useState(0);

  const prevReview = () => {
    setActiveReview((prev) => (prev <= 0 ? feedbackData.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setActiveReview((prev) => (prev >= feedbackData.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div className="relative flex items-center justify-center">
        <button
          onClick={prevReview}
          className="hidden lg:flex cursor-pointer border border-black/20 p-6 rounded-full absolute -left-16"
        >
          <Image src="/common/previous.png" width={8} height={6} alt="prev" />
        </button>

        <div className="relative w-full max-w-full lg:max-w-187.5 min-h-88 lg:min-h-85.5">
          <button
            onClick={prevReview}
            className="lg:hidden cursor-pointer absolute left-2 top-1/2 -translate-y-1/2 z-20 border p-3 rounded-full bg-white"
          >
            <Image src="/common/previous.png" width={8} height={6} alt="prev" />
          </button>

          {feedbackData?.map((item, index) => (
            <div
              key={item?.id}
              className={`
                absolute inset-0
                flex flex-col justify-center
                bg-white rounded-2xl
                px-4 py-6 sm:px-8 sm:py-8 lg:px-31.25
                transition-all duration-500 ease-out
                ${
                  activeReview === index
                    ? "opacity-100 scale-100 z-10"
                    : "opacity-0 scale-95 pointer-events-none"
                }
              `}
            >
              <h4 className="text-primary text-sm sm:text-lg leading-[160%] tracking-[-0.012em] text-center">
                "{item?.review}"
                {isAdmin && (
                  <EditContent
                    currentData={item?.review}
                    title="Edit Review"
                    keyPath={`feedback.${activeReview}.review`}
                  />
                )}
              </h4>

              <div className="flex mt-6 sm:mt-8 items-center justify-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-200" />
                <div>
                  <h5 className="text-sm sm:text-lg text-primary">
                    {item?.name}
                    {isAdmin && (
                      <EditContent
                        currentData={item?.name}
                        title="Edit Name"
                        keyPath={`feedback.${activeReview}.name`}
                      />
                    )}
                    , {item?.role}
                    {isAdmin && (
                      <EditContent
                        currentData={item?.role}
                        title="Edit Role"
                        keyPath={`feedback.${activeReview}.role`}
                      />
                    )}
                  </h5>
                  <p className="text-xs sm:text-sm text-[#909DA2]">
                    {item?.position}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={nextReview}
            className="lg:hidden border cursor-pointer border-black/20 absolute right-2 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white"
          >
            <Image src="/common/next2.png" width={25} height={6} alt="next" />
          </button>
        </div>

        <button
          onClick={nextReview}
          className="hidden border border-black/20 cursor-pointer lg:flex p-4 rounded-full absolute -right-16"
        >
          <Image
            src="/common/next2.png"
            className="opacity-50"
            width={25}
            height={6}
            alt="next"
          />
        </button>
      </div>
      <div className="flex gap-3 mt-6 overflow-x-auto lg:grid lg:grid-cols-3 lg:gap-5">
        {feedbackData?.map((item, index) => (
          <div
            key={item?.id}
            onClick={() => setActiveReview(index)}
            className={`min-w-[240px] lg:min-w-0 flex cursor-pointer bg-white rounded-2xl p-4 gap-4 transition-opacity ${
              activeReview === index ? "opacity-100" : "opacity-60"
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-orange-200" />
            <div>
              <h5 className="text-sm sm:text-base text-primary">
                {item?.name}
              </h5>
              <p className="text-xs sm:text-sm text-[#909DA2]">
                {item?.rating} Star Rated
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
