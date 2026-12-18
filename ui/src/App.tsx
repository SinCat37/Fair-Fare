import { useEffect, useMemo, useState } from "react";
import AuthScreen from "@/components/AuthScreen";
import ResidentView from "@/components/ResidentView";
import VendorView from "@/components/VendorView";
import CompareView from "@/components/CompareView";
import VerificationAdminPanel from "@/components/VerificationAdminPanel";
import VerificationRequestForm from "@/components/VerificationRequestForm";
import { INITIAL_ORDERS, INITIAL_VENDORS } from "@/data";
import { Bolt Database } from "@/lib/supabase";
import type { Billing, CartEntry, Item, ShopVerification, User, Vendor, VendorOrder } from "@/types";

type Tab = "resident" | "vendor" | "compare" | "verify";

const TABS: { id: Tab; label: string }[] = [
  { id: "resident", label: "Resident Storefront" },
  { id: "vendor", label: "Vendor Mode" },
  { id: "compare", label: "Fair Fare vs. Dark Stores" },
  { id: "verify", label: "Shop Verification" },
];

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("resident");
  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [maxRadius, setMaxRadius] = useState(1.5);
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [fulfillmentMode, setFulfillmentMode] = useState<"pickup" | "runner">("pickup");
  const [orderPlacedMsg, setOrderPlacedMsg] = useState("");
  const [vendorOrders, setVendorOrders] = useState<VendorOrder[]>(INITIAL_ORDERS);
  const [verifications, setVerifications] = useState<ShopVerification[]>([]);
  const [verifyLoadError, setVerifyLoadError] = useState("");

  const loadVerifications = () => {
    Bolt Database
      .from("shop_verifications")
      .select("*")
      .order("submitted_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) {
          setVerifyLoadError("Could not load verification requests.");
          return;
        }
        setVerifyLoadError("");
        setVerifications(data ?? []);
      });
  };

  useEffect(() => {
    loadVerifications();
  }, []);

  const handleLogout = () => {
    setCurrentUser(null);
    setOrderPlacedMsg("");
  };

  const filteredVendors = useMemo(() => {
    return vendors.filter((v) => {
      if (v.distanceKm > maxRadius) return false;
      if (categoryFilter === "All") return true;
      if (categoryFilter === "Pickup") return v.pickupAvailable;
      return v.category === categoryFilter;
    });
  }, [vendors, maxRadius, categoryFilter]);

  const addToCart = (vendor: Vendor, item: Item) => {
    if (!item.inStock) return;
    setOrderPlacedMsg("");
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: { vendor, item, qty: existing ? existing.qty + 1 : 1 },
      };
    });
  };

  const updateQty = (itemId: string, delta: number) => {
    setOrderPlacedMsg("");
    setCart((prev) => {
      const entry = prev[itemId];
      if (!entry) return prev;
      const nextQty = entry.qty + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: { ...entry, qty: nextQty } };
    });
  };

  const cartEntries = Object.values(cart);

  const billing: Billing = useMemo(() => {
    const subtotal = cartEntries.reduce((sum, e) => sum + e.item.price * e.qty, 0);
    const darkStoreEquivalent = cartEntries.reduce(
      (sum, e) => sum + e.item.darkStorePrice * e.qty,
      0
    );
    const farthestKm = cartEntries.length
      ? Math.max(...cartEntries.map((e) => e.vendor.distanceKm))
      : 0;
    const deliveryFee =
      subtotal === 0 || fulfillmentMode === "pickup" ? 0 : farthestKm <= 1.0 ? 10 : 15;
    const total = subtotal + deliveryFee;
    const savingsVsDarkStore = Math.max(0, darkStoreEquivalent + 25 - total);
    return { subtotal, deliveryFee, total, vendorPayout: subtotal, savingsVsDarkStore };
  }, [cartEntries, fulfillmentMode]);

  const handlePlaceOrder = () => {
    if (cartEntries.length === 0) {
      setOrderPlacedMsg("Add at least one item to your local basket first.");
      return;
    }
    const modeText =
      fulfillmentMode === "pickup"
        ? "Zero-Fee Self-Pickup (₹0)"
        : `Neighborhood Runner Delivery (₹${billing.deliveryFee})`;
    setOrderPlacedMsg(
      `Order Placed! Total Paid: ₹${billing.total} via ${modeText}. Local vendor keeps 100% (₹${billing.vendorPayout}, ₹0 commission).`
    );
    setCart({});
  };

  const toggleItemStock = (vendorId: string, itemId: string) => {
    setVendors((prev) =>
      prev.map((v) =>
        v.id === vendorId
          ? { ...v, items: v.items.map((it) => (it.id === itemId ? { ...it, inStock: !it.inStock } : it)) }
          : v
      )
    );
  };

  const markOrderReady = (orderId: string) => {
    setVendorOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, ready: true } : o)));
  };

  if (!currentUser) {
    return <AuthScreen onAuth={setCurrentUser} />;
  }

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1e2923]">
      <header className="sticky top-0 z-30 bg-gradient-to-r from-[#1b4332] to-[#2d6a4f] text-white shadow-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white font-extrabold text-[#1b4332]">
              FF
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Fair Fare</h1>
              <p className="text-xs text-emerald-100">
                Signed in as <strong>{currentUser.name}</strong> ({currentUser.role})
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <nav className="flex rounded-xl bg-black/20 p-1 text-xs font-semibold">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-3 py-1.5 transition ${
                    activeTab === tab.id
                      ? "bg-white text-[#1b4332]"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
            <button
              onClick={handleLogout}
              className="rounded-xl border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="border-b border-[#dfe6e1] bg-[#e8f3ed] px-4 py-2 text-xs font-semibold text-[#1b4332]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2">
          <span>✓ 0% Vendor Commission (100% Earnings Stay Local)</span>
          <span>✓ Morning-Restocked Produce &amp; Kirana Essentials</span>
          <span>✓ ₹0 Self-Pickup • ₹10–₹15 Neighborhood Runner Delivery</span>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {activeTab === "resident" && (
          <ResidentView
            vendors={vendors}
            verifications={verifications}
            filteredVendors={filteredVendors}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            maxRadius={maxRadius}
            setMaxRadius={setMaxRadius}
            cart={cart}
            addToCart={addToCart}
            updateQty={updateQty}
            fulfillmentMode={fulfillmentMode}
            setFulfillmentMode={setFulfillmentMode}
            billing={billing}
            orderPlacedMsg={orderPlacedMsg}
            onPlaceOrder={handlePlaceOrder}
          />
        )}
        {activeTab === "vendor" && (
          <VendorView
            vendors={vendors}
            orders={vendorOrders}
            onToggleStock={toggleItemStock}
            onMarkReady={markOrderReady}
          />
        )}
        {activeTab === "compare" && <CompareView vendors={vendors} />}
        {activeTab === "verify" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <VerificationRequestForm
              vendorId={"v1"}
              defaultShopName={
                currentUser.role === "vendor"
                  ? currentUser.name.replace(/\s*\(.*\)\s*$/, "")
                  : ""
              }
            />
            <div>
              {verifyLoadError ? (
                <p className="rounded-2xl border border-red-200 bg-red-50 p-5 text-xs font-semibold text-red-700">
                  {verifyLoadError}
                </p>
              ) : (
                <VerificationAdminPanel
                  requests={verifications}
                  onChanged={loadVerifications}
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}