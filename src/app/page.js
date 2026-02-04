import { Faq } from "@/components/main/Faq";
import FeedBack from "@/components/main/FeedBack";
import HealthCompanionHero from "@/components/main/HealthCompanionHero";
import HomeBanner from "@/components/main/HomeBanner";
import LaunchOffer from "@/components/main/LaunchOffer";
import LogoLoop from "@/components/main/LogoLoop";
import React from "react";

export const logos = [
  "/common/logo1.png",
  "/common/logo2.png",
  "/common/logo3.png",
  "/common/logo4.png",
  "/common/logo5.png",
];

const getContent = async () => {
  const res = await fetch("http://localhost:3000/api/content", {
    next: { tags: ["content"] },
    cache: "no-store",
  });
  return res.json();
};

export default async function page() {
  const { hero, about, feedback, faq } = await getContent();
  return (
    <>
      <HomeBanner hero={hero} />
      <LogoLoop logos={logos} />
      <HealthCompanionHero about={about} />
      <FeedBack feedbackData={feedback} />
      <Faq faqData={faq} />
      <LaunchOffer />
    </>
  );
}
