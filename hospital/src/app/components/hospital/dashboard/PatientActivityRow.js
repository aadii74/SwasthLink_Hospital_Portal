"use client";

import { Eye } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

export default function PatientActivityRow({
  patientId,
  patientName,
  recordType,
  doctorName,
  date,
  status,
  onView,
}) {
  return (
    <tr className="border-b border-slate-100 transition-colors hover:bg-blue-50/50">
      {/* Patient Information */}
      <td className="px-4 py-4">
        <div>
          <p className="text-sm font-semibold text-[#10145f]">
            {patientName}
          </p>
          <p className="mt-1 text-xs text-slate-500">{patientId}</p>
        </div>
      </td>

      {/* Record Type */}
      <td className="px-4 py-4">
        <span className="text-sm text-slate-600">{recordType}</span>
      </td>

      {/* Doctor */}
      <td className="px-4 py-4">
        <span className="text-sm text-slate-600">{doctorName}</span>
      </td>

      {/* Date */}
      <td className="px-4 py-4">
        <span className="whitespace-nowrap text-sm text-slate-500">
          {date}
        </span>
      </td>

      {/* Status */}
      <td className="px-4 py-4">
        <StatusBadge status={status} />
      </td>

      {/* Action */}
      <td className="px-4 py-4 text-right">
        <button
          type="button"
          onClick={onView}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100"
        >
          <Eye size={15} />
          View
        </button>
      </td>
    </tr>
  );
}