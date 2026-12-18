import { BadgeCheck, XCircle, Clock } from "lucide-react";
import type { ShopVerification } from "@/types";

const STATUS_STYLES: Record<
  ShopVerification["status"],
  { icon: typeof BadgeCheck; classes: string; label: string }
> = {
  approved: {
    icon: BadgeCheck,
    classes: "bg-[#e8f3ed] text-[#1b4332]",
    label: "Verified Shop",
  },
  pending: {
    icon: Clock,
    classes: "bg-amber-100 text-amber-700",
    label: "Verification Pending",
  },
  rejected: {
    icon: XCircle,
    classes: "bg-red-50 text-red-700",
    label: "Verification Rejected",
  },
};

export default function VerificationBadge({ status }: { status: ShopVerification["status"] }) {
  const { icon: Icon, classes, label } = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${classes}`}
    >
      <Icon size={12} /> {label}
    </span>
  );
}