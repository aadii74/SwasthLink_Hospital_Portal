
"use client";

import {
  FileText,
  Eye,
  Download,
  CalendarDays,
  UserRound,
} from "lucide-react";

import HealthRecordStatusBadge from "./HealthRecordStatusBadge";

export default function HealthRecordRow({ record, onView, onDownload }) {
  return (
    <tr className="border-b border-slate-100 transition hover:bg-slate-50">

      {/* Record Details */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <FileText size={20} />
          </div>

          <div>
            <p className="font-semibold text-slate-800">
              {record.title}
            </p>

            <p className="text-xs text-slate-500">
              {record.id}
            </p>
          </div>
        </div>
      </td>

      {/* Record Type */}
      <td className="px-5 py-4">
        <span className="text-sm text-slate-600">
          {record.type}
        </span>
      </td>

      {/* Doctor */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <UserRound size={16} className="text-slate-400" />
          {record.doctor}
        </div>
      </td>

      {/* Date */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <CalendarDays size={16} className="text-slate-400" />
          {record.date}
        </div>
      </td>

      {/* Status */}
      <td className="px-5 py-4">
        <HealthRecordStatusBadge status={record.status} />
      </td>

      {/* Actions */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onView(record)}
            title="View Record"
            className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
          >
            <Eye size={18} />
          </button>

          <button
            type="button"
            onClick={() => onDownload(record)}
            title="Download Record"
            className="rounded-lg p-2 text-green-600 transition hover:bg-green-50"
          >
            <Download size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
}
