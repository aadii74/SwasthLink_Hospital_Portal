
"use client";

import {
  X,
  UserRound,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Droplet,
  ShieldCheck,
} from "lucide-react";

import PatientStatusBadge from "./PatientStatusBadge";

export default function PatientDetailsModal({ patient, onClose }) {
  if (!patient) return null;

  const details = [
    {
      label: "Patient ID",
      value: patient.id,
      icon: UserRound,
    },
    {
      label: "Date of Birth",
      value: patient.dateOfBirth,
      icon: CalendarDays,
    },
    {
      label: "Gender",
      value: patient.gender,
      icon: UserRound,
    },
    {
      label: "Blood Group",
      value: patient.bloodGroup,
      icon: Droplet,
    },
    {
      label: "Phone Number",
      value: patient.phone,
      icon: Phone,
    },
    {
      label: "Email Address",
      value: patient.email,
      icon: Mail,
    },
    {
      label: "Address",
      value: patient.address,
      icon: MapPin,
    },
    {
      label: "Registration Date",
      value: patient.registrationDate,
      icon: CalendarDays,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Patient Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Complete patient profile information
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Patient Profile */}
        <div className="border-b border-slate-100 bg-slate-50 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
              {patient.name
                .split(" ")
                .map((word) => word[0])
                .slice(0, 2)
                .join("")}
            </div>

            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-800">
                {patient.name}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {patient.id}
              </p>
            </div>

            <PatientStatusBadge status={patient.status} />
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    {item.label}
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                    {item.value || "Not available"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Privacy Notice */}
        <div className="mx-5 mb-5 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck
            size={22}
            className="shrink-0 text-blue-600"
          />

          <p className="text-xs leading-5 text-blue-800">
            Patient profile information is protected.
            Access to medical records requires the
            appropriate patient authorization.
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-slate-200 p-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
