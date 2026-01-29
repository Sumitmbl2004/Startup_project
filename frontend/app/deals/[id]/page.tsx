"use client";

import { getDeal, claimDeal } from "@/lib/api";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function DealDetailsPage() {
  const { id } = useParams();
  const [deal, setDeal] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchDeal() {
      try {
        const data = await getDeal(id as string);
        setDeal(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchDeal();
  }, [id]);

  async function handleClaim() {
    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login to claim this deal");
      return;
    }

    const res = await claimDeal(id as string, token);
    setMessage(res.message || "Deal claimed successfully");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-8 py-12">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold mb-4">{deal.title}</h1>
        <p className="text-zinc-400 mb-6">{deal.partner}</p>

        <p className="text-zinc-300 mb-8">{deal.description}</p>

        {deal.isLocked ? (
          <div className="border border-red-500 text-red-400 p-4 rounded-lg">
            This deal is locked. Verification is required.
          </div>
        ) : (
          <button
            onClick={handleClaim}
            className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-zinc-200 transition"
          >
            Claim Deal
          </button>
        )}

        {message && (
          <p className="mt-6 text-sm text-zinc-400">{message}</p>
        )}
      </div>
    </main>
  );
}
