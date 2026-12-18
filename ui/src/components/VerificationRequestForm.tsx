import { useState } from "react";
import { ShieldCheck, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { BoltDatabase } from "@/lib/supabase";

interface Props {
  vendorId: string;
  defaultShopName: string;
}

type Feedback = { kind: "success" | "error"; text: string } | null;

export default function VerificationRequestForm({ vendorId, defaultShopName }: Props) {
  const [shopName, setShopName] = useState(defaultShopName);
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [license, setLicense] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName.trim() || !ownerName.trim() || !phone.trim() || !address.trim()) {
      setFeedback({ kind: "error", text: "Please fill in shop name, owner name, phone, and address." });
      return;
    }
    setSaving(true);
    setFeedback(null);
    const { error } = await BoltDatabase.from("shop_verifications").insert({
      vendor_id: vendorId,
      shop_name: shopName.trim(),
      owner_name: ownerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      license_number: license.trim() || null,
      status: "pending",
    });
    setSaving(false);
    if (error) {
      setFeedback({ kind: "error", text: "Could not submit your request. Please try again." });
      return;
    }
    setFeedback({
      kind: "success",
      text: "Request submitted! Our team will review your shop details shortly.",
    });
    setOwnerName("");
    setPhone("");
    setAddress("");
    setLicense("");
  };

  const inputClass =
    "w-full rounded-xl border border-[#dfe6e1] px-3 py-2 text-xs outline-none transition focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/10";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#dfe6e1] bg-white p-5 shadow-sm"
    >
      <h3 className="mb-1 flex items-center gap-2 text-sm font-bold text-[#1b4332]">
        <ShieldCheck size={16} /> Get Your Shop Verified
      </h3>
      <p className="mb-4 text-[11px] leading-relaxed text-[#5c6b62]">
        Verified shops earn a trust badge on the resident storefront and rank higher in
        search. Submit your details for review.
      </p>

      <div className="space-y-2.5">
        <input
          type="text"
          placeholder="Shop name"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          className={inputClass}
        />
        <input
          type="text"
          placeholder="Owner full name"
          value={ownerName}
          onChange={(e) => setOwnerName(e.target.value)}
          className={inputClass}
        />
        <input
          type="tel"
          placeholder="Contact phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={inputClass}
        />
        <textarea
          placeholder="Shop street address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={2}
          className={inputClass}
        />
        <input
          type="text"
          placeholder="Trade license number (optional)"
          value={license}
          onChange={(e) => setLicense(e.target.value)}
          className={inputClass}
        />
      </div>

      {feedback && (
        <p
          className={`mt-3 flex items-start gap-1.5 rounded-lg px-3 py-2 text-[11px] font-semibold ${
            feedback.kind === "success"
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-700"
          }`}
        >
          {feedback.kind === "success" ? (
            <CheckCircle2 size={13} className="mt-0.5 shrink-0" />
          ) : (
            <AlertCircle size={13} className="mt-0.5 shrink-0" />
          )}
          {feedback.text}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1b4332] py-2.5 text-xs font-bold text-white transition hover:bg-[#2d6a4f] disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        {saving && <Loader2 size={14} className="animate-spin" />}
        {saving ? "Submitting..." : "Submit for Verification"}
      </button>
    </form>
  );
}