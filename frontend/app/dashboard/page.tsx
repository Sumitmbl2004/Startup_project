"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, logout } from "@/lib/auth";

type Deal = {
  _id: string;
  title: string;
  description: string;
  discount: string;
  isLocked: boolean;
};

export default function DashboardPage() {
  const router = useRouter();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.push("/login");
      return;
    }

    fetch("http://localhost:5000/api/deals", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setDeals(data);
        setLoading(false);
      })
      .catch(() => {
        logout();
      });
  }, [router]);

  if (loading) {
    return <p className="text-white p-8">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {deals.map((deal) => (
          <div
            key={deal._id}
            className="border border-zinc-700 rounded-xl p-6 bg-zinc-900"
          >
            <h2 className="text-xl font-semibold mb-2">
              {deal.title}
            </h2>
            <p className="text-zinc-400 mb-2">
              {deal.description}
            </p>
            <p className="font-bold mb-4">
              {deal.discount}
            </p>

            {deal.isLocked ? (
              <span className="text-yellow-400">
                🔒 Verification required
              </span>
            ) : (
              <span className="text-green-400">
                ✅ Available
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
