
"use client";

import {
  Eye,
  Pencil,
  Trash2,
  Mail,
  Phone,
} from "lucide-react";

import DoctorStatusBadge from "./DoctorStatusBadge";

export default function DoctorTableRow({
  doctor,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <tr className="border-b border-slate-100 transition hover:bg-slate-50">
      {/* Doctor Details */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
            {doctor.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)}
          </div>

          <div>
            <p className="font-semibold text-slate-800">
              {doctor.name}
            </p>

            <p className="text-xs text-slate-500">
              ID: {doctor.id}
            </p>
          </div>
        </div>
      </td>

      {/* Contact */}
      <td className="px-5 py-4">
        <div className="space-y-1">
          <p className="flex items-center gap-2 text-sm text-slate-600">
            <Mail size={14} />
            {doctor.email}
          </p>

          <p className="flex items-center gap-2 text-xs text-slate-500">
            <Phone size={13} />
            {doctor.phone}
          </p>
        </div>
      </td>

      {/* Specialization */}
      <td className="px-5 py-4">
        <p className="text-sm font-medium text-slate-700">
          {doctor.specialization}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          {doctor.qualification}
        </p>
      </td>

      {/* Department */}
      <td className="px-5 py-4 text-sm text-slate-600">
        {doctor.department}
      </td>

      {/* Experience */}
      <td className="px-5 py-4 text-sm text-slate-600">
        {doctor.experience} Years
      </td>

      {/* Status */}
      <td className="px-5 py-4">
        <DoctorStatusBadge status={doctor.status} />
      </td>

      {/* Actions */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onView(doctor)}
            title="View Details"
            className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
          >
            <Eye size={17} />
          </button>

          <button
            type="button"
            onClick={() => onEdit(doctor)}
            title="Edit Doctor"
            className="rounded-lg p-2 text-amber-600 transition hover:bg-amber-50"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(doctor)}
            title="Delete Doctor"
            className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </td>
    </tr>
  );
}
