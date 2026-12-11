"use client";

import { ClipboardList } from "lucide-react";

export default function PrescriptionClinicalInfo({ formData, handleChange }) {
  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
          <ClipboardList size={22} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Clinical Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Record the diagnosis and any instructions for the patient.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="diagnosis"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Diagnosis
          </label>

          <input
            id="diagnosis"
            name="diagnosis"
            type="text"
            value={formData.diagnosis}
            onChange={handleChange}
            placeholder="e.g. Acute viral fever with mild dehydration"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="notes"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Notes & Advice
          </label>

          <textarea
            id="notes"
            name="notes"
            rows={4}
            value={formData.notes}
            onChange={handleChange}
            placeholder="Add dosage instructions, lifestyle advice or follow-up guidance..."
            className={`${inputClass} resize-none`}
          />
        </div>
      </div>
    </div>
  );
}
