"use client";
import { useAdmin } from "@/app/Providers/AdminContext";
import { useState } from "react";

export default function LoginModal({ onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { checkAdmin } = useAdmin();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });
    if (res.ok) {
      await checkAdmin();
      localStorage.setItem("admin", JSON.stringify({ email, name: "admin" }));
      onClose();
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-0">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white w-full max-w-sm sm:max-w-md rounded-2xl p-5 sm:p-6 shadow-xl z-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-5 sm:mb-6 text-center">
          Admin Login
        </h2>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              placeholder="admin@gmail.com"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-xl px-4 py-2 sm:py-2.5 focus:outline-none focus:ring-2 focus:ring-black/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              placeholder="admin123"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-xl px-4 py-2 sm:py-2.5 focus:outline-none focus:ring-2 focus:ring-black/20"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2.5 sm:py-3 rounded-xl font-medium hover:bg-black/90 transition"
          >
            Login
          </button>
        </form>

        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-500 hover:text-black cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
