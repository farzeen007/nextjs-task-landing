"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import LoginModal from "../auth/LoginModal";
import { useAdmin } from "@/app/Providers/AdminContext";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { isAdmin, loading, checkAdmin } = useAdmin();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin");
    if (storedAdmin) {
      setUser(JSON.parse(storedAdmin));
    }
  }, [isAdmin]);

  const handleLogout = async () => {
    const res = await fetch("/api/admin/logout", {
      method: "POST",
      credentials: "include",
    });

    if (res.ok) {
      localStorage.removeItem("admin");
      setUser(null);
      await checkAdmin();
    }
  };

  return (
    <>
      <header className="bg-main-bg">
        <div className="app-container py-5 flex justify-between items-center gap-4">
          {/* Logo */}
          <div className="relative w-full max-w-31.25 aspect-125/34 cursor-pointer">
            <Image
              src="/common/logo.png"
              fill
              className="object-contain"
              alt="logo"
              priority
            />
          </div>

          {/* Right Side */}
          {loading ? (
            <div className="flex items-center justify-center h-11 w-20 sm:w-35">
              <div className="h-5 w-5 rounded-full border-2 border-black/20 border-t-black animate-spin" />
            </div>
          ) : isAdmin && user ? (
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-2xl max-w-full">
              <div className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-orange-100 overflow-hidden shrink-0">
                <Image
                  src="/common/user.png"
                  alt="user"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col leading-tight gap-1 sm:gap-1">
                <span className="text-sm sm:text-base font-semibold text-black">
                  {user.name}
                </span>
                <span className="hidden sm:block text-xs sm:text-sm text-gray-500">
                  {user.email}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="ml-2 sm:ml-2 px-3 sm:px-4 py-1 text-sm sm:text-base
                           text-blue-500 border border-blue-500 rounded-full font-medium
                           hover:bg-blue-50 transition cursor-pointer whitespace-nowrap"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setOpen(true)}
              className="border text-sm sm:text-lg font-medium leading-8.5 px-4 sm:px-7.5 py-2 sm:py-2.5 border-[#00000008] bg-white rounded-4xl hover:border-black/20 transition-all cursor-pointer whitespace-nowrap"
            >
              Admin login
            </button>
          )}
        </div>
      </header>

      {open && <LoginModal onClose={() => setOpen(false)} />}
    </>
  );
}
