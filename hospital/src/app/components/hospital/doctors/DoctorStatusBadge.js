
"use client";

export default function DoctorStatusBadge({ status }) {
  const styles = {
    Active: "bg-green-100 text-green-700 ring-green-200",
    Inactive: "bg-red-100 text-red-700 ring-red-200",
  };

  const badgeStyle =
    styles[status] || "bg-slate-100 text-slate-600 ring-slate-200";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${badgeStyle}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Active" ? "bg-green-600" : "bg-red-500"
        }`}
      />

      {status}
    </span>
  );
}
