"use client";

import { Pill } from "lucide-react";

export default function PrescriptionMedicinesTable({ prescription }) {
  const medicines = prescription.medicines || [];

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 p-5">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Prescribed Medicines
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Dosage and duration instructions for each medicine.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
          <Pill size={15} />
          {medicines.length} Medicines
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-5 py-4">#</th>
              <th className="px-5 py-4">Medicine</th>
              <th className="px-5 py-4">Dosage</th>
              <th className="px-5 py-4">Frequency</th>
              <th className="px-5 py-4">Duration</th>
              <th className="px-5 py-4">Instructions</th>
            </tr>
          </thead>

          <tbody>
            {medicines.length > 0 ? (
              medicines.map((medicine, index) => (
                <tr
                  key={`${medicine.name}-${index}`}
                  className="border-b border-slate-100 transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4 text-sm font-semibold text-slate-500">
                    {index + 1}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                    {medicine.name || "Unnamed medicine"}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {medicine.dosage || "—"}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {medicine.frequency || "—"}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {medicine.duration || "—"}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {medicine.instructions || "—"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center">
                  <Pill size={36} className="mx-auto mb-3 text-slate-300" />

                  <p className="font-semibold text-slate-700">
                    No medicines added
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    This prescription does not contain any medicines.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
