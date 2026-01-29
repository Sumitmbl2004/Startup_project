"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    router.push("/login");
  }

  return (
    <nav className="w-full bg-black border-b border-zinc-800 px-8 py-4 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold text-white">
        StartupBenefits
      </Link>

      <div className="flex items-center gap-6">
        <Link href="/deals" className="text-zinc-400 hover:text-white">
          Deals
        </Link>

        {isLoggedIn ? (
          <>
            <Link
              href="/dashboard"
              className="text-zinc-400 hover:text-white"
            >
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="text-red-400 hover:text-red-300"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="text-zinc-400 hover:text-white"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="px-4 py-2 bg-white text-black rounded-lg font-semibold hover:bg-zinc-200 transition"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
