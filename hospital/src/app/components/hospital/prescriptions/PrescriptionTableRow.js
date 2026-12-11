
"use client";

import Link from "next/link";
import { Eye, Pencil, CalendarDays } from "lucide-react";
import PrescriptionStatusBadge from "./PrescriptionStatusBadge";

export default function PrescriptionTableRow({ prescription }) {
  return (
    <tr className="border-b border-slate-100 transition hover:bg-slate-50">
      {/* Prescription ID */}
      <td className="px-5 py-4">
        <span className="font-semibold text-blue-600">
          {prescription.id}
        </span>
        <p className="mt-1 text-xs text-slate-500">
          {prescription.type}
        </p>
      </td>

      {/* Patient */}
      <td className="px-5 py-4">
        <p className="font-medium text-slate-800">
          {prescription.patientName}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {prescription.patientId}
        </p>
      </td>

      {/* Doctor */}
      <td className="px-5 py-4 text-sm text-slate-600">
        {prescription.doctor}
      </td>

      {/* Date */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <CalendarDays size={15} />
          {prescription.date}
        </div>
      </td>

      {/* Medicines */}
      <td className="px-5 py-4 text-sm text-slate-600">
        {Array.isArray(prescription.medicines)
          ? prescription.medicines.length
          : prescription.medicines || 0}{" "}
        Medicines
      </td>

      {/* Status */}
      <td className="px-5 py-4">
        <PrescriptionStatusBadge status={prescription.status} />
      </td>

      {/* Actions */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <Link
            href={`/hospital/prescriptions/${prescription.id}`}
            title="View Prescription"
            className="text-blue-600 transition hover:text-blue-800"
          >
            <Eye size={19} />
          </Link>

          <Link
            href={`/hospital/prescriptions/edit/${prescription.id}`}
            title="Edit Prescription"
            className="text-slate-500 transition hover:text-green-600"
          >
            <Pencil size={18} />
          </Link>
        </div>
      </td>
    </tr>
  );
}
