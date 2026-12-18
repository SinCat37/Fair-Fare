import type { Vendor, VendorOrder } from "@/types";

export const INITIAL_VENDORS: Vendor[] = [
  {
    id: "v1",
    name: "Sri Vegetable & Fruits (Shivamma's Stall)",
    category: "Produce",
    distanceKm: 0.4,
    restocked: "Restocked Today • 6:30 AM",
    pickupAvailable: true,
    items: [
      { id: "i1", name: "Farm Fresh Tomatoes", unit: "1 kg", price: 32, darkStorePrice: 46, inStock: true },
      { id: "i2", name: "Fresh Palak (Spinach)", unit: "1 bunch", price: 15, darkStorePrice: 25, inStock: true },
      { id: "i3", name: "Red Onions", unit: "1 kg", price: 38, darkStorePrice: 52, inStock: true },
      { id: "i4", name: "Yelakki Bananas", unit: "1 dozen", price: 55, darkStorePrice: 74, inStock: true },
    ],
  },
  {
    id: "v2",
    name: "Lakshmi Neighborhood Kirana & Provision",
    category: "Kirana",
    distanceKm: 0.9,
    restocked: "Morning Stock • 7:15 AM",
    pickupAvailable: true,
    items: [
      { id: "i5", name: "Unpolished Toor Dal", unit: "1 kg", price: 148, darkStorePrice: 179, inStock: true },
      { id: "i6", name: "Farm Fresh Eggs", unit: "12 pcs", price: 72, darkStorePrice: 92, inStock: true },
      { id: "i7", name: "Cold-Pressed Groundnut Oil", unit: "1 L", price: 185, darkStorePrice: 220, inStock: true },
    ],
  },
  {
    id: "v3",
    name: "Corner Greens & Daily Dairy",
    category: "Produce",
    distanceKm: 1.4,
    restocked: "Restocked Today • 6:00 AM",
    pickupAvailable: false,
    items: [
      { id: "i8", name: "Coriander & Green Chillies", unit: "Combo", price: 20, darkStorePrice: 34, inStock: true },
      { id: "i9", name: "Fresh Farm Curd", unit: "500 g", price: 30, darkStorePrice: 40, inStock: true },
    ],
  },
];

export const INITIAL_ORDERS: VendorOrder[] = [
  {
    id: "FF-201",
    buyer: "Ananya R. (0.5 km away)",
    items: "Farm Fresh Tomatoes (1 kg), Fresh Palak (2 bunches)",
    fulfillment: "Zero-Fee Self-Pickup (₹0)",
    vendorPayout: 62,
    ready: false,
  },
  {
    id: "FF-202",
    buyer: "Karthik M. (1.1 km away)",
    items: "Red Onions (2 kg), Yelakki Bananas (1 dozen)",
    fulfillment: "Neighborhood Runner (₹15)",
    vendorPayout: 131,
    ready: false,
  },
];

export const CATEGORY_FILTERS = [
  { key: "All", label: "All Local" },
  { key: "Produce", label: "Morning-Fresh Produce" },
  { key: "Kirana", label: "Kirana & Essentials" },
  { key: "Pickup", label: "Self-Pickup Ready (₹0)" },
] as const;