
"use client";

import PrescriptionTableRow from "./PrescriptionTableRow";
import { ClipboardList } from "lucide-react";

export default function PrescriptionsTable({ prescriptions, loading }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-5 py-4">Prescription ID</th>
              <th className="px-5 py-4">Patient</th>
              <th className="px-5 py-4">Doctor</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Medicines</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-5 py-14 text-center text-sm text-slate-500">
                  Loading prescriptions...
                </td>
              </tr>
            ) : prescriptions.length > 0 ? (
              prescriptions.map((prescription) => (
                <PrescriptionTableRow
                  key={prescription.id}
                  prescription={prescription}
                />
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-5 py-14 text-center">
                  <div className="flex flex-col items-center">
                    <ClipboardList
                      size={38}
                      className="mb-3 text-slate-300"
                    />

                    <p className="font-semibold text-slate-700">
                      No prescriptions found
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or filter.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
        Showing {prescriptions.length} prescriptions
      </div>
    </div>
  );
}
