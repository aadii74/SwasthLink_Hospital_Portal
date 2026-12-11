
"use client";

import { FileText } from "lucide-react";

export default function HealthRecordBasicInfo({
  formData,
  handleChange,
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <FileText size={21} />
        </div>

        <div>
          <h2 className="font-bold text-slate-800">
            Basic Record Information
          </h2>

          <p className="text-sm text-slate-500">
            Enter the medical record details.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        {/* Record Title */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Record Title <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Blood Test Report"
            required
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Record Type */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Record Type <span className="text-red-500">*</span>
          </label>

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">Select Record Type</option>
            <option value="Prescription">Prescription</option>
            <option value="Diagnosis">Diagnosis</option>
            <option value="Lab Report">Lab Report</option>
            <option value="Imaging">Imaging</option>
            <option value="Discharge Summary">Discharge Summary</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Record Date */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Record Date <span className="text-red-500">*</span>
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Doctor Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Doctor Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            placeholder="Enter doctor's name"
            required
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Description
          </label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            placeholder="Enter diagnosis, treatment details, or additional notes..."
            className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

      </div>
    </section>
  );
}
