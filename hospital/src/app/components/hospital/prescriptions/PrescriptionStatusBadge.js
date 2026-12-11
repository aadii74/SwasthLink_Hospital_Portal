
"use client";

const statusStyles = {
  Active: "bg-green-100 text-green-700",
  Completed: "bg-blue-100 text-blue-700",
  Expired: "bg-red-100 text-red-700",
};

export default function PrescriptionStatusBadge({ status }) {
  const styles =
    statusStyles[status] || "bg-slate-100 text-slate-600";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles}`}
    >
      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
      {status || "Unknown"}
    </span>
  );
}
