"use client";

import { ShieldCheck, TriangleAlert } from "lucide-react";

export default function PrescriptionNotes({ prescription }) {
  return (
    <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-slate-800">
          Notes & Advice
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Instructions recorded by the consulting doctor.
        </p>

        <p className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-4 text-sm leading-7 text-slate-600">
          {prescription.notes || "No additional notes recorded."}
        </p>
      </div>

      <aside className="rounded-xl border border-orange-100 bg-orange-50 p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-orange-100 p-2 text-orange-600">
            <TriangleAlert size={20} />
          </div>

          <h2 className="text-sm font-bold text-orange-800">
            Important Reminder
          </h2>
        </div>

        <p className="mt-3 text-xs leading-5 text-orange-800">
          Take medicines exactly as prescribed. Do not stop a course early
          without consulting the prescribing doctor.
        </p>

        <div className="mt-4 flex items-center gap-2 border-t border-orange-100 pt-4 text-xs font-medium text-orange-700">
          <ShieldCheck size={16} />
          Verified by hospital records
        </div>
      </aside>
    </section>
  );
}
