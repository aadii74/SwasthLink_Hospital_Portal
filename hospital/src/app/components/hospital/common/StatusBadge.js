"use client";

const statusStyles = {
  Active: "bg-green-100 text-green-700 ring-green-200",
  Pending: "bg-yellow-100 text-yellow-700 ring-yellow-200",
  Approved: "bg-blue-100 text-blue-700 ring-blue-200",
  Rejected: "bg-red-100 text-red-700 ring-red-200",
  Completed: "bg-emerald-100 text-emerald-700 ring-emerald-200",
  Inactive: "bg-slate-100 text-slate-600 ring-slate-200",
  Expired: "bg-orange-100 text-orange-700 ring-orange-200",
};

export default function StatusBadge({ status = "Pending" }) {
  const style =
    statusStyles[status] || "bg-slate-100 text-slate-600 ring-slate-200";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${style}`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}