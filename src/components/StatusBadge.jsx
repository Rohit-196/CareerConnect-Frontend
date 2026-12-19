import { CheckCircle2, Clock3, XCircle } from "lucide-react";

const STATUS = {
  accepted: {
    label: "Accepted",
    className: "bg-success-soft text-success",
    icon: CheckCircle2,
  },
  rejected: {
    label: "Rejected",
    className: "bg-danger-soft text-destructive",
    icon: XCircle,
  },
  pending: {
    label: "Pending",
    className: "bg-warning-soft text-warning",
    icon: Clock3,
  },
};

// status: "accepted" | "rejected" | "pending", in any letter case.
// Anything else shows as pending.
const StatusBadge = ({ status }) => {
  const config = STATUS[status?.toLowerCase()] || STATUS.pending;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${config.className}`}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {config.label}
    </span>
  );
};

export default StatusBadge;