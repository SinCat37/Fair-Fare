import { IndianRupee, PackageCheck, ToggleLeft, ToggleRight, Store } from "lucide-react";
import type { Vendor, VendorOrder } from "@/types";

interface Props {
  vendors: Vendor[];
  orders: VendorOrder[];
  onToggleStock: (vendorId: string, itemId: string) => void;
  onMarkReady: (orderId: string) => void;
}

export default function VendorView({ vendors, orders, onToggleStock, onMarkReady }: Props) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        {vendors.map((vendor) => (
          <div
            key={vendor.id}
            className="rounded-2xl border border-[#dfe6e1] bg-white p-5 shadow-sm"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#dfe6e1] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e8f3ed] text-[#1b4332]">
                  <Store size={17} />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#1b4332]">{vendor.name}</h2>
                  <p className="text-[11px] text-[#5c6b62]">
                    {vendor.distanceKm} km away • {vendor.category}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#e8f3ed] px-2.5 py-1 text-[10px] font-bold text-[#1b4332]">
                {vendor.items.filter((i) => i.inStock).length}/{vendor.items.length} in stock
              </span>
            </div>

            <ul className="space-y-2">
              {vendor.items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#eef2ef] bg-[#fafcfa] px-3.5 py-2.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1e2923]">{item.name}</p>
                    <p className="text-[11px] text-[#5c6b62]">
                      {item.unit} • Sells at ₹{item.price} (dark store: ₹
                      {item.darkStorePrice})
                    </p>
                  </div>
                  <button
                    onClick={() => onToggleStock(vendor.id, item.id)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold transition ${
                      item.inStock
                        ? "bg-[#e8f3ed] text-[#1b4332] hover:bg-[#d7e9df]"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {item.inStock ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
                    {item.inStock ? "In Stock" : "Out of Stock"}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="lg:col-span-1">
        <div className="sticky top-24 space-y-4">
          <div className="rounded-2xl border border-[#dfe6e1] bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-sm font-bold text-[#1b4332]">Today's Orders</h3>
            {orders.length === 0 ? (
              <p className="rounded-xl bg-[#faf7f2] px-3.5 py-4 text-center text-xs text-[#5c6b62]">
                No orders yet today. New orders from residents will appear here.
              </p>
            ) : (
              <ul className="space-y-3">
                {orders.map((o) => (
                  <li
                    key={o.id}
                    className={`rounded-xl border px-3.5 py-3 transition ${
                      o.ready ? "border-[#cfe0d6] bg-[#f4faf6]" : "border-[#dfe6e1] bg-white"
                    }`}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#1b4332]">{o.id}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          o.ready
                            ? "bg-green-100 text-green-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {o.ready ? "Ready for Pickup" : "Preparing"}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5c6b62]">{o.buyer}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#1e2923]">{o.items}</p>
                    <p className="mt-1 text-[11px] font-semibold text-[#5c6b62]">
                      {o.fulfillment}
                    </p>
                    <div className="mt-2 flex items-center justify-between border-t border-[#eef2ef] pt-2">
                      <span className="flex items-center gap-1 text-xs font-extrabold text-[#1b4332]">
                        <IndianRupee size={12} strokeWidth={3} />
                        {o.vendorPayout} payout (0% commission)
                      </span>
                      {!o.ready && (
                        <button
                          onClick={() => onMarkReady(o.id)}
                          className="flex items-center gap-1.5 rounded-lg bg-[#1b4332] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#2d6a4f]"
                        >
                          <PackageCheck size={13} /> Mark Ready
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-[#dfe6e1] bg-[#e8f3ed] p-4 text-[11px] leading-relaxed text-[#1b4332]">
            <p>
              <strong>Your storefront, your prices.</strong> Fair Fare never takes a cut.
              Toggle stock as it changes through the day so neighbors always see accurate
              availability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}