
"use client";

import {
  X,
  FileText,
  CalendarDays,
  UserRound,
  Activity,
  Download,
} from "lucide-react";

import HealthRecordStatusBadge from "./HealthRecordStatusBadge";

export default function HealthRecordDetailsModal({
  record,
  onClose,
  onDownload,
}) {
  if (!record) return null;

  const details = [
    {
      label: "Record ID",
      value: record.id,
    },
    {
      label: "Record Type",
      value: record.type,
    },
    {
      label: "Doctor",
      value: record.doctor,
    },
    {
      label: "Record Date",
      value: record.date,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileText size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Record Details
              </h2>

              <p className="text-xs text-slate-500">
                Medical document information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Record Title
            </p>

            <h3 className="mt-1 text-xl font-bold text-slate-800">
              {record.title}
            </h3>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-slate-700">
              Record Status
            </p>

            <HealthRecordStatusBadge status={record.status} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {details.map((item, index) => {
              const icons = [
                FileText,
                Activity,
                UserRound,
                CalendarDays,
              ];

              const Icon = icons[index];

              return (
                <div
                  key={item.label}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="flex items-center gap-2 text-slate-400">
                    <Icon size={16} />
                    <p className="text-xs">{item.label}</p>
                  </div>

                  <p className="mt-2 text-sm font-semibold text-slate-800">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
            <p className="text-sm leading-6 text-blue-800">
              The actual medical document preview will be available
              after secure file storage and backend integration.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-2 border-t border-slate-200 p-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => onDownload(record)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Download size={17} />
            Download Record
          </button>
        </div>
      </div>
    </div>
  );
}
