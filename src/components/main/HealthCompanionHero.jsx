"use client";
import { useAdmin } from "@/app/Providers/AdminContext";
import Image from "next/image";
import React from "react";
import { EditContent } from "../contentUpdate/EditContent";

export default function HealthCompanionHero({ about }) {
  const { isAdmin } = useAdmin();

  return (
    <section className="app-container py-6 sm:py-8 lg:py-15 px-4 sm:px-6">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-12">
        <div className="w-full lg:max-w-lg py-3 sm:py-5 flex flex-col gap-5 sm:gap-6">
          <h5 className="text-xl sm:text-2xl lg:text-4xl font-semibold lg:font-medium text-primary-text leading-tight">
            {about?.title}
            {isAdmin && (
              <EditContent
                currentData={about?.title}
                title="Edit Title"
                keyPath="about.title"
              />
            )}
          </h5>

          <div className="text-sm sm:text-base lg:text-lg">
            <div className="text-primary-text mb-2">
              {about?.subTitle}
              {isAdmin && (
                <EditContent
                  currentData={about?.subTitle}
                  title="Edit Sub Title"
                  keyPath="about.subTitle"
                />
              )}
            </div>
            <div className="text-muted leading-relaxed">
              {about?.description}
              {isAdmin && (
                <EditContent
                  currentData={about?.description}
                  title="Edit Description"
                  keyPath="about.description"
                />
              )}
            </div>
          </div>

          <button className="self-start border text-sm sm:text-base lg:text-lg leading-8.5 px-6 sm:px-7.5 py-2 sm:py-2.5 border-[#00000008] cursor-pointer bg-white rounded-4xl hover:border-black/20 transition-all font-semibold">
            Read more
          </button>
        </div>

        <div className="w-full max-w-xs sm:max-w-sm lg:max-w-lg bg-background-third p-4 sm:p-5 lg:p-8 rounded-2xl">
          <Image
            src="/common/timetracker.png"
            width={460}
            height={320}
            className="w-full h-auto object-contain"
            alt="time tracker"
          />
        </div>
      </div>
    </section>
  );
}
