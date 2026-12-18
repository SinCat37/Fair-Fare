import { useState } from "react";
import { ShieldCheck, Loader2, CheckCircle2, XCircle, ClipboardList } from "lucide-react";
import { BoltDatabase } from "@/lib/supabase";
import type { ShopVerification } from "@/types";

interface Props {
  requests: ShopVerification[];
  onChanged: () => void;
}

export default function VerificationAdminPanel({ requests, onChanged }: Props) {
  const [busyId, setBusyId] = useState<string | null>(null);

  const review = async (id: string, status: "approved" | "rejected") => {
    setBusyId(id);
    const { error } = await BoltDatabase.from("shop_verifications")
      .update({ status, reviewed_at: new Date().toISOString() })
      .eq("id", id);
    setBusyId(null);
    if (!error) onChanged();
  };

  return (
    <div className="rounded-2xl border border-[#dfe6e1] bg-white p-5 shadow-sm">
      <h3 className="mb-1 flex items-center gap-2 text-sm font-bold text-[#1b4332]">
        <ShieldCheck size={16} /> Shop Verification Queue
      </h3>
      <p className="mb-4 text-[11px] text-[#5c6b62]">
        Review submitted shop details. Approved shops display a "Verified Shop" badge to
        residents.
      </p>

      {requests.length === 0 ? (
        <p className="flex items-center justify-center gap-2 rounded-xl bg-[#faf7f2] px-3.5 py-4 text-center text-xs text-[#5c6b62]">
          <ClipboardList size={14} /> No verification requests yet.
        </p>
      ) : (
        <ul className="space-y-3">
          {requests.map((r) => (
            <li key={r.id} className="rounded-xl border border-[#eef2ef] bg-[#fafcfa] px-3.5 py-3">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#1b4332]">{r.shop_name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    r.status === "approved"
                      ? "bg-green-100 text-green-700"
                      : r.status === "rejected"
                        ? "bg-red-50 text-red-700"
                        : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {r.status}
                </span>
              </div>
              <p className="text-[11px] text-[#5c6b62]">
                {r.owner_name} • {r.phone}
              </p>
              <p className="text-[11px] text-[#5c6b62]">{r.address}</p>
              {r.license_number && (
                <p className="text-[11px] text-[#8a978d]">License: {r.license_number}</p>
              )}
              {r.status === "pending" && (
                <div className="mt-2 flex gap-2 border-t border-[#eef2ef] pt-2">
                  <button
                    onClick={() => review(r.id, "approved")}
                    disabled={busyId === r.id}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1b4332] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#2d6a4f] disabled:opacity-50"
                  >
                    {busyId === r.id ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <CheckCircle2 size={13} />
                    )}
                    Approve
                  </button>
                  <button
                    onClick={() => review(r.id, "rejected")}
                    disabled={busyId === r.id}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-[11px] font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    <XCircle size={13} /> Reject
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}