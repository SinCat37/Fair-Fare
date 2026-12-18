import { Store, MapPin, Clock, PackageCheck, ShoppingBasket, Plus, Minus, Truck, Footprints } from "lucide-react";
import VerificationBadge from "@/components/VerificationBadge";
import type { Billing, CartEntry, Item, ShopVerification, Vendor } from "@/types";
import { CATEGORY_FILTERS } from "@/data";

interface Props {
  vendors: Vendor[];
  verifications: ShopVerification[];
  filteredVendors: Vendor[];
  categoryFilter: string;
  setCategoryFilter: (v: string) => void;
  maxRadius: number;
  setMaxRadius: (v: number) => void;
  cart: Record<string, CartEntry>;
  addToCart: (vendor: Vendor, item: Item) => void;
  updateQty: (itemId: string, delta: number) => void;
  fulfillmentMode: "pickup" | "runner";
  setFulfillmentMode: (v: "pickup" | "runner") => void;
  billing: Billing;
  orderPlacedMsg: string;
  onPlaceOrder: () => void;
}

export default function ResidentView(props: Props) {
  const {
    verifications,
    filteredVendors,
    categoryFilter,
    setCategoryFilter,
    maxRadius,
    setMaxRadius,
    cart,
    addToCart,
    updateQty,
    fulfillmentMode,
    setFulfillmentMode,
    billing,
    orderPlacedMsg,
    onPlaceOrder,
  } = props;

  const cartEntries = Object.values(cart);
  const approvedVendorIds = new Set(
    verifications.filter((v) => v.status === "approved").map((v) => v.vendor_id)
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setCategoryFilter(f.key)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  categoryFilter === f.key
                    ? "border-[#1b4332] bg-[#1b4332] text-white"
                    : "border-[#dfe6e1] bg-white text-[#1e2923] hover:bg-emerald-50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <select
            value={maxRadius}
            onChange={(e) => setMaxRadius(parseFloat(e.target.value))}
            className="rounded-lg border border-[#dfe6e1] bg-white px-3 py-1.5 text-xs font-semibold"
          >
            <option value={2.0}>Radius: Within 2.0 km</option>
            <option value={1.5}>Radius: Within 1.5 km</option>
            <option value={1.0}>Radius: Within 1.0 km</option>
          </select>
        </div>

        <div className="space-y-4">
          {filteredVendors.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#dfe6e1] bg-white p-8 text-center text-sm text-[#5c6b62]">
              No vendors match this filter. Try widening the radius or switching category.
            </div>
          )}
          {filteredVendors.map((vendor) => (
            <div
              key={vendor.id}
              className="rounded-2xl border border-[#dfe6e1] bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex flex-wrap items-start justify-between gap-2 border-b border-[#dfe6e1] pb-3">
                <div>
                  <h2 className="text-base font-bold text-[#1b4332]">{vendor.name}</h2>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5c6b62]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} /> {vendor.distanceKm} km away
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} /> {vendor.restocked}
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {approvedVendorIds.has(vendor.id) && (
                    <VerificationBadge status="approved" />
                  )}
                  <span className="rounded-full bg-[#e8f3ed] px-2.5 py-1 text-[10px] font-bold text-[#1b4332]">
                    {vendor.category}
                  </span>
                  {vendor.pickupAvailable && (
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700">
                      Pickup Available (₹0 Fee)
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-2">
                {vendor.items.map((item) => {
                  const inCart = cart[item.id];
                  return (
                    <li
                      key={item.id}
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition ${
                        item.inStock
                          ? "border-[#eef2ef] bg-[#fafcfa] hover:border-[#cfe0d6]"
                          : "border-[#eef2ef] bg-gray-50 opacity-70"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1e2923]">{item.name}</p>
                        <p className="text-[11px] text-[#5c6b62]">{item.unit}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-sm font-bold text-[#1b4332]">₹{item.price}</p>
                          <p className="text-[10px] text-[#8a978d] line-through">
                            Dark store ₹{item.darkStorePrice}
                          </p>
                        </div>
                        {!item.inStock ? (
                          <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-[11px] font-bold text-gray-500">
                            Out of Stock
                          </span>
                        ) : inCart ? (
                          <div className="flex items-center gap-1.5 rounded-lg border border-[#1b4332]/20 bg-white px-1 py-0.5">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="rounded-md p-1.5 text-[#1b4332] transition hover:bg-[#e8f3ed]"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-5 text-center text-sm font-bold text-[#1b4332]">
                              {inCart.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="rounded-md p-1.5 text-[#1b4332] transition hover:bg-[#e8f3ed]"
                              aria-label="Increase quantity"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addToCart(vendor, item)}
                            className="flex items-center gap-1.5 rounded-lg bg-[#1b4332] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#2d6a4f]"
                          >
                            <ShoppingBasket size={13} /> Add
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Basket & Checkout */}
      <div className="lg:col-span-1">
        <div className="sticky top-24 space-y-4">
          <div className="rounded-2xl border border-[#dfe6e1] bg-white p-5 shadow-sm">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#1b4332]">
              <ShoppingBasket size={16} /> Your Local Basket ({cartEntries.length}{" "}
              {cartEntries.length === 1 ? "item" : "items"})
            </h3>

            {cartEntries.length === 0 ? (
              <p className="rounded-xl bg-[#faf7f2] px-3.5 py-4 text-center text-xs text-[#5c6b62]">
                Basket is empty. Add fresh produce from vendors within your radius.
              </p>
            ) : (
              <ul className="mb-4 space-y-2 border-b border-[#dfe6e1] pb-3 text-xs">
                {cartEntries.map((e) => (
                  <li key={e.item.id} className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-[#1e2923]">
                        {e.item.name}{" "}
                        <span className="font-normal text-[#5c6b62]">× {e.qty}</span>
                      </p>
                      <p className="text-[10px] text-[#8a978d]">{e.vendor.name}</p>
                    </div>
                    <span className="font-bold text-[#1b4332]">₹{e.item.price * e.qty}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mb-3">
              <p className="mb-1.5 text-[11px] font-bold text-[#1b4332]">Fulfillment</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setFulfillmentMode("pickup")}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-bold transition ${
                    fulfillmentMode === "pickup"
                      ? "border-[#1b4332] bg-[#e8f3ed] text-[#1b4332]"
                      : "border-[#dfe6e1] bg-white text-[#5c6b62]"
                  }`}
                >
                  <Footprints size={13} /> Self-Pickup (₹0)
                </button>
                <button
                  onClick={() => setFulfillmentMode("runner")}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-bold transition ${
                    fulfillmentMode === "runner"
                      ? "border-[#1b4332] bg-[#e8f3ed] text-[#1b4332]"
                      : "border-[#dfe6e1] bg-white text-[#5c6b62]"
                  }`}
                >
                  <Truck size={13} /> Runner Delivery
                </button>
              </div>
            </div>

            <div className="space-y-1.5 border-t border-[#dfe6e1] pt-3 text-xs">
              <div className="flex justify-between text-[#5c6b62]">
                <span>Subtotal (goes 100% to vendor)</span>
                <span className="font-semibold text-[#1e2923]">₹{billing.subtotal}</span>
              </div>
              <div className="flex justify-between text-[#5c6b62]">
                <span>Delivery / Pickup Fee</span>
                <span className="font-semibold text-[#1e2923]">
                  {billing.deliveryFee === 0 ? "FREE" : `₹${billing.deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-[#5c6b62]">
                <span>Same basket at a dark store</span>
                <span>₹{billing.subtotal + 25}+ (est.)</span>
              </div>
              <div className="flex justify-between border-t border-[#dfe6e1] pt-2 text-sm font-extrabold text-[#1b4332]">
                <span>Total to Pay</span>
                <span>₹{billing.total}</span>
              </div>
              {billing.savingsVsDarkStore > 0 && (
                <p className="rounded-lg bg-[#e8f3ed] px-3 py-2 text-center text-[11px] font-bold text-[#1b4332]">
                  You save ₹{billing.savingsVsDarkStore} vs. a quick-commerce app!
                </p>
              )}
            </div>

            {orderPlacedMsg && (
              <p className="mt-3 rounded-xl bg-green-50 px-3.5 py-3 text-[11px] font-semibold leading-relaxed text-green-800">
                {orderPlacedMsg}
              </p>
            )}

            <button
              onClick={onPlaceOrder}
              disabled={cartEntries.length === 0}
              className="mt-4 w-full rounded-xl bg-[#1b4332] py-2.5 text-sm font-bold text-white transition hover:bg-[#2d6a4f] disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              Place Order (Vendor Keeps 100%)
            </button>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-[#dfe6e1] bg-[#e8f3ed] p-4 text-[11px] leading-relaxed text-[#1b4332]">
            <PackageCheck size={16} className="mt-0.5 shrink-0" />
            <p>
              <strong>0% commission promise:</strong> every rupee of your subtotal reaches
              the neighborhood vendor directly. Runner fees only cover the delivery
              neighbor's time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}