
"use client";

import { Search, Filter, CalendarDays } from "lucide-react";

export default function HealthRecordsToolbar({
  search,
  setSearch,
  recordType,
  setRecordType,
  dateRange,
  setDateRange,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <Filter size={18} className="text-blue-600" />

        <h3 className="font-semibold text-slate-800">
          Search & Filter Records
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Search */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Search Records
          </label>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 focus-within:border-blue-500">
            <Search size={18} className="text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or doctor..."
              className="w-full bg-transparent py-2.5 text-sm outline-none"
            />
          </div>
        </div>

        {/* Record Type */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Record Type
          </label>

          <select
            value={recordType}
            onChange={(e) => setRecordType(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="All">All Records</option>
            <option value="Prescription">Prescription</option>
            <option value="Diagnosis">Diagnosis</option>
            <option value="Lab Report">Lab Report</option>
            <option value="Imaging">Imaging</option>
            <option value="Discharge Summary">Discharge Summary</option>
          </select>
        </div>

        {/* Date Range */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600">
            From Date
          </label>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3">
            <CalendarDays size={18} className="text-slate-400" />

            <input
              type="date"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full bg-transparent py-2.5 text-sm text-slate-700 outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
