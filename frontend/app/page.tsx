"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl text-center"
      >
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          Startup Benefits <br />
          <span className="text-zinc-400">That Actually Matter</span>
        </h1>

        <p className="text-lg text-zinc-400 mb-10">
          Exclusive SaaS deals on cloud, analytics, marketing, and productivity
          tools — built for founders, indie hackers, and early teams.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link
            href="/deals"
            className="px-8 py-4 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition"
          >
            Explore Deals →
          </Link>

          <Link
            href="/register"
            className="px-8 py-4 rounded-xl border border-zinc-600 text-white hover:border-zinc-400 transition"
          >
            Get Started
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
