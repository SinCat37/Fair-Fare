import { TrendingDown, Scale, HandCoins, Zap } from "lucide-react";
import type { Vendor } from "@/types";

interface Props {
  vendors: Vendor[];
}

export default function CompareView({ vendors }: Props) {
  const allItems = vendors.flatMap((v) =>
    v.items.map((it) => ({ ...it, vendor: v }))
  );
  const localTotal = allItems.reduce((s, i) => s + i.price, 0);
  const darkTotal = allItems.reduce((s, i) => s + i.darkStorePrice, 0);
  const pct = Math.round(((darkTotal - localTotal) / darkTotal) * 100);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#dfe6e1] bg-white p-5 shadow-sm">
          <div className="mb-2 flex items-center gap-2 text-[#1b4332]">
            <Scale size={17} />
            <p className="text-xs font-bold uppercase tracking-wide">Same Basket Cost</p>
          </div>
          <p className="text-2xl font-extrabold text-[#1b4332]">
            ₹{localTotal} <span className="text-sm font-semibold text-[#5c6b62]">vs ₹{darkTotal}</span>
          </p>
          <p className="mt-1 text-[11px] text-[#5c6b62]">
            One of every item, street price vs. dark store price.
          </p>
        </div>
        <div className="rounded-2xl border border-[#dfe6e1] bg-white p-5 shadow-sm">
          <div className="mb-2 flex items-center gap-2 text-[#1b4332]">
            <TrendingDown size={17} />
            <p className="text-xs font-bold uppercase tracking-wide">Average Savings</p>
          </div>
          <p className="text-2xl font-extrabold text-[#1b4332]">{pct}%</p>
          <p className="mt-1 text-[11px] text-[#5c6b62]">
            Cheaper than quick-commerce apps — with zero surge pricing.
          </p>
        </div>
        <div className="rounded-2xl border border-[#dfe6e1] bg-white p-5 shadow-sm">
          <div className="mb-2 flex items-center gap-2 text-[#1b4332]">
            <HandCoins size={17} />
            <p className="text-xs font-bold uppercase tracking-wide">Vendor Commission</p>
          </div>
          <p className="text-2xl font-extrabold text-[#1b4332]">0%</p>
          <p className="mt-1 text-[11px] text-[#5c6b62]">
            Vendors keep 100% of every sale. No hidden platform fees.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#dfe6e1] bg-white shadow-sm">
        <div className="border-b border-[#dfe6e1] px-5 py-4">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[#1b4332]">
            <Zap size={16} /> Item-by-Item Fair Fare vs. Dark Store Pricing
          </h2>
          <p className="mt-0.5 text-[11px] text-[#5c6b62]">
            Street prices collected from morning-restocked local stalls (1–2 km zone).
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-xs">
            <thead>
              <tr className="bg-[#faf7f2] text-[10px] font-bold uppercase tracking-wide text-[#5c6b62]">
                <th className="px-5 py-3">Item</th>
                <th className="px-5 py-3">Local Vendor</th>
                <th className="px-5 py-3">Fair Fare Price</th>
                <th className="px-5 py-3">Dark Store Price</th>
                <th className="px-5 py-3">You Save</th>
              </tr>
            </thead>
            <tbody>
              {allItems.map((it) => {
                const saved = it.darkStorePrice - it.price;
                const pctSaved = Math.round((saved / it.darkStorePrice) * 100);
                return (
                  <tr
                    key={it.id}
                    className="border-t border-[#eef2ef] transition hover:bg-[#fafcfa]"
                  >
                    <td className="px-5 py-3">
                      <p className="font-semibold text-[#1e2923]">{it.name}</p>
                      <p className="text-[10px] text-[#8a978d]">
                        {it.vendor.name.split("(")[0].trim()} • {it.unit}
                      </p>
                    </td>
                    <td className="px-5 py-3 text-[#5c6b62]">
                      {it.vendor.distanceKm} km
                    </td>
                    <td className="px-5 py-3 font-extrabold text-[#1b4332]">₹{it.price}</td>
                    <td className="px-5 py-3 text-[#5c6b62] line-through">
                      ₹{it.darkStorePrice}
                    </td>
                    <td className="px-5 py-3">
                      <span className="rounded-full bg-[#e8f3ed] px-2.5 py-1 font-bold text-[#1b4332]">
                        ₹{saved} ({pctSaved}%)
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}