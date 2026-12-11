
"use client";

export default function HealthRecordStatusBadge({ status }) {
  const statusStyles = {
    Available: "bg-green-100 text-green-700",
    Pending: "bg-amber-100 text-amber-700",
    Archived: "bg-slate-100 text-slate-600",
    Verified: "bg-blue-100 text-blue-700",
  };

  const style =
    statusStyles[status] || "bg-slate-100 text-slate-600";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${style}`}
    >
      <span
        className={`mr-2 h-1.5 w-1.5 rounded-full ${
          status === "Available"
            ? "bg-green-600"
            : status === "Pending"
            ? "bg-amber-600"
            : status === "Verified"
            ? "bg-blue-600"
            : "bg-slate-500"
        }`}
      />

      {status}
    </span>
  );
}
