import Image from "next/image";
import Link from "next/link";
import React from "react";

const footerData = [
  {
    id: 1,
    title: "Company",
    links: [
      { title: "Home", href: "/" },
      { title: "Early Access", href: "/" },
      { title: "404", href: "/" },
    ],
  },
  {
    id: 2,
    title: "App",
    links: [
      { title: "Download For IOS", href: "/" },
      { title: "Download For Android", href: "/" },
    ],
  },
  {
    id: 3,
    title: "Legal Pages",
    links: [
      { title: "Privacy Policy", href: "/" },
      { title: "Terms & Conditions", href: "/" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="app-container py-6 flex flex-col gap-8 lg:flex-row lg:justify-between">
        {/* Left section */}
        <div className="flex flex-col gap-3 lg:max-w-105">
          <div className="relative w-full max-w-31.25 aspect-125/34 cursor-pointer shrink-0">
            <Image
              src="/common/logo.png"
              fill
              className="object-contain"
              alt="logo"
              preload
            />
          </div>

          <p className="text-sm text-medium-black font-medium leading-[160%]">
            innovative health assistant app that leverages artificial
            intelligence to provide personalized wellness recommendations.
          </p>

          <p className="text-sm text-medium-black font-medium leading-[160%]">
            hello@reppoo.com
          </p>
        </div>

        {/* Links section */}
        <ul className="flex flex-col gap-8 sm:flex-row sm:gap-10">
          {footerData.map((item) => (
            <li key={item.title} className="flex flex-col gap-2">
              <h5 className="font-bold text-base leading-[160%]">
                {item.title}
              </h5>

              {item.links.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="text-base text-[#696B68] leading-[160%]"
                >
                  {link.title}
                </Link>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
