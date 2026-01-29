import { getDeals } from "@/lib/api";
import Link from "next/link";

type Deal = {
  _id: string;
  title: string;
  partner: string;
  description: string;
  isLocked: boolean;
};

export default async function DealsPage() {
  const deals: Deal[] = await getDeals();

  return (
    <main className="min-h-screen bg-black text-white px-8 py-12">
      <h1 className="text-4xl font-bold mb-10">Available Deals</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {deals.map((deal) => (
          <Link
            key={deal._id}
            href={`/deals/${deal._id}`}
            className={`relative rounded-xl border p-6 transition
              ${
                deal.isLocked
                  ? "border-zinc-700 bg-zinc-900 opacity-60"
                  : "border-zinc-700 hover:border-white hover:shadow-lg"
              }
            `}
          >
            {deal.isLocked && (
              <span className="absolute top-4 right-4 text-xs bg-red-600 px-2 py-1 rounded">
                Locked
              </span>
            )}

            <h2 className="text-xl font-semibold mb-2">
              {deal.title}
            </h2>

            <p className="text-sm text-zinc-400 mb-4">
              {deal.partner}
            </p>

            <p className="text-sm text-zinc-500 line-clamp-3">
              {deal.description}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
