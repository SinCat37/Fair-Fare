export type Role = "resident" | "vendor";

export interface Item {
  id: string;
  name: string;
  unit: string;
  price: number;
  darkStorePrice: number;
  inStock: boolean;
}

export interface Vendor {
  id: string;
  name: string;
  category: "Produce" | "Kirana";
  distanceKm: number;
  restocked: string;
  pickupAvailable: boolean;
  items: Item[];
}

export interface CartEntry {
  vendor: Vendor;
  item: Item;
  qty: number;
}

export interface VendorOrder {
  id: string;
  buyer: string;
  items: string;
  fulfillment: string;
  vendorPayout: number;
  ready: boolean;
}

export interface User {
  name: string;
  contact: string;
  role: Role;
}

export interface Billing {
  subtotal: number;
  deliveryFee: number;
  total: number;
  vendorPayout: number;
  savingsVsDarkStore: number;
}

export interface ShopVerification {
  id: string;
  vendor_id: string;
  shop_name: string;
  owner_name: string;
  phone: string;
  address: string;
  license_number: string | null;
  status: "pending" | "approved" | "rejected";
  submitted_at: string;
  reviewed_at: string | null;
}