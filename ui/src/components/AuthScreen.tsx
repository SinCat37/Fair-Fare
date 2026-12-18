import React, { useState } from "react";
import type { Role, User } from "@/types";

interface Props {
  onAuth: (user: User) => void;
}

export default function AuthScreen({ onAuth }: Props) {
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [nameInput, setNameInput] = useState("");
  const [contactInput, setContactInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role>("resident");
  const [authError, setAuthError] = useState("");

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim() || !passwordInput.trim()) {
      setAuthError("Please enter your phone/email and password.");
      return;
    }
    if (authMode === "signup" && !nameInput.trim()) {
      setAuthError("Please enter your full name to create an account.");
      return;
    }
    const displayName =
      nameInput.trim() ||
      (selectedRole === "vendor"
        ? "Shivamma (Sri Vegetable & Fruits)"
        : contactInput.split("@")[0]);
    onAuth({
      name: displayName,
      contact: contactInput.trim(),
      role: selectedRole,
    });
  };

  const handleDemoLogin = (role: Role) => {
    onAuth(
      role === "vendor"
        ? {
            name: "Shivamma (Sri Vegetable & Fruits)",
            contact: "shivamma@fairfare.local",
            role,
          }
        : {
            name: "Ananya R. (Local Resident)",
            contact: "ananya@fairfare.local",
            role,
          }
    );
  };

  const inputClass =
    "w-full rounded-xl border border-[#dfe6e1] px-3.5 py-2.5 outline-none transition focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/10";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf7f2] px-4 py-8 text-[#1e2923]">
      <div className="w-full max-w-md rounded-2xl border border-[#dfe6e1] bg-white p-7 shadow-lg">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1b4332] text-base font-extrabold text-white">
            FF
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#1b4332]">Fair Fare</h1>
            <p className="text-xs text-[#5c6b62]">
              Hyper-Local Neighborhood Vendor Connect (1–2 km Zone)
            </p>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 rounded-xl bg-[#faf7f2] p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setAuthMode("signin");
              setAuthError("");
            }}
            className={`rounded-lg py-2 transition ${
              authMode === "signin"
                ? "bg-[#1b4332] text-white"
                : "text-[#5c6b62] hover:text-[#1e2923]"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode("signup");
              setAuthError("");
            }}
            className={`rounded-lg py-2 transition ${
              authMode === "signup"
                ? "bg-[#1b4332] text-white"
                : "text-[#5c6b62] hover:text-[#1e2923]"
            }`}
          >
            Sign Up / Create Account
          </button>
        </div>

        <form onSubmit={handleAuthSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="mb-1.5 block font-bold text-[#1b4332]">
              Select Your Role
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelectedRole("resident")}
                className={`rounded-xl border px-3 py-2.5 text-left font-semibold transition ${
                  selectedRole === "resident"
                    ? "border-[#1b4332] bg-[#e8f3ed] text-[#1b4332]"
                    : "border-[#dfe6e1] bg-white text-[#5c6b62]"
                }`}
              >
                Resident (Buyer)
                <span className="mt-0.5 block text-[10px] font-normal">
                  Shop fresh within 1–2 km
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole("vendor")}
                className={`rounded-xl border px-3 py-2.5 text-left font-semibold transition ${
                  selectedRole === "vendor"
                    ? "border-[#1b4332] bg-[#e8f3ed] text-[#1b4332]"
                    : "border-[#dfe6e1] bg-white text-[#5c6b62]"
                }`}
              >
                Local Vendor
                <span className="mt-0.5 block text-[10px] font-normal">
                  0% commission storefront
                </span>
              </button>
            </div>
          </div>

          {authMode === "signup" && (
            <div>
              <label className="mb-1 block font-bold">Full Name / Shop Name</label>
              <input
                type="text"
                placeholder="e.g., Shivamma or Ananya R."
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label className="mb-1 block font-bold">Phone Number or Email</label>
            <input
              type="text"
              placeholder="e.g., 9876543210 or name@example.com"
              value={contactInput}
              onChange={(e) => setContactInput(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block font-bold">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className={inputClass}
            />
          </div>

          {authError && (
            <p className="rounded-lg bg-red-50 px-3 py-2 font-semibold text-red-700">
              {authError}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#1b4332] py-2.5 text-sm font-bold text-white transition hover:bg-[#2d6a4f]"
          >
            {authMode === "signin" ? "Sign In to Fair Fare" : "Create Account & Enter"}
          </button>
        </form>

        <div className="mt-5 border-t border-[#dfe6e1] pt-4">
          <p className="mb-2 text-center text-[11px] font-semibold text-[#5c6b62]">
            Quick Demo Access (For Presentation / Testing)
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleDemoLogin("resident")}
              className="rounded-lg border border-[#dfe6e1] bg-[#faf7f2] py-2 font-semibold text-[#1b4332] transition hover:bg-[#e8f3ed]"
            >
              Demo as Resident
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin("vendor")}
              className="rounded-lg border border-[#dfe6e1] bg-[#faf7f2] py-2 font-semibold text-[#1b4332] transition hover:bg-[#e8f3ed]"
            >
              Demo as Vendor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}