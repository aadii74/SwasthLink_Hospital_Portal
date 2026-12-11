
"use client";

import Link from "next/link";
import { Eye, Pencil } from "lucide-react";

import PatientStatusBadge from "./PatientStatusBadge";

export default function PatientTableRow({ patient, onView }) {
  return (
    <tr className="border-b border-slate-100 transition hover:bg-slate-50">

      {/* Patient */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
            {patient.name
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 2)}
          </div>

          <div>
            <p className="font-semibold text-slate-800">
              {patient.name}
            </p>
            <p className="text-xs text-slate-500">
              {patient.id}
            </p>
          </div>
        </div>
      </td>

      {/* Contact */}
      <td className="px-5 py-4">
        <p className="text-sm text-slate-700">{patient.phone}</p>
        <p className="text-xs text-slate-500">{patient.email}</p>
      </td>

      {/* Gender */}
      <td className="px-5 py-4 text-sm text-slate-600">
        {patient.gender}
      </td>

      {/* Blood Group */}
      <td className="px-5 py-4 text-sm font-medium text-slate-700">
        {patient.bloodGroup}
      </td>

      {/* Registration */}
      <td className="px-5 py-4 text-sm text-slate-600">
        {patient.registrationDate}
      </td>

      {/* Status */}
      <td className="px-5 py-4">
        <PatientStatusBadge status={patient.status} />
      </td>

      {/* Actions */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={() => onView(patient)}
            title="View Patient"
            className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
          >
            <Eye size={18} />
          </button>

          <Link
            href={`/hospital/patients/edit/${encodeURIComponent(patient.id)}`}
            title="Edit Patient"
            className="inline-flex items-center justify-center rounded-lg p-2 text-green-600 hover:bg-green-50"
          >
            <Pencil size={18} />
          </Link>

        </div>
      </td>

    </tr>
  );
}
