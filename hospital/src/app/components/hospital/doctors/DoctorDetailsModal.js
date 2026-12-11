
"use client";

import {
  X,
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseMedical,
  GraduationCap,
  IdCard,
  CalendarDays,
} from "lucide-react";

import DoctorStatusBadge from "./DoctorStatusBadge";

export default function DoctorDetailsModal({ doctor, onClose }) {
  if (!doctor) return null;

  const details = [
    {
      label: "Email Address",
      value: doctor.email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: doctor.phone,
      icon: Phone,
    },
    {
      label: "Date of Birth",
      value: doctor.dateOfBirth || "Not provided",
      icon: CalendarDays,
    },
    {
      label: "Address",
      value: doctor.address || "Not provided",
      icon: MapPin,
    },
    {
      label: "Specialization",
      value: doctor.specialization,
      icon: BriefcaseMedical,
    },
    {
      label: "Qualification",
      value: doctor.qualification,
      icon: GraduationCap,
    },
    {
      label: "Registration Number",
      value: doctor.registrationNumber || "Not provided",
      icon: IdCard,
    },
    {
      label: "Department",
      value: doctor.department,
      icon: BriefcaseMedical,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <h2 className="text-xl font-bold text-[#10145f]">
              Doctor Details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Complete professional information
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Doctor Profile */}
        <div className="flex flex-col items-center gap-3 bg-blue-50/50 p-6 sm:flex-row">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-700">
            <UserRound size={32} />
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-lg font-bold text-[#10145f]">
              {doctor.name}
            </h3>

            <p className="text-sm text-slate-500">
              Doctor ID: {doctor.id}
            </p>

            <div className="mt-2">
              <DoctorStatusBadge status={doctor.status} />
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <Icon size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-slate-400">
                    {item.label}
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}

          <div>
            <p className="text-xs text-slate-400">
              Experience
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {doctor.experience} Years
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">
              Gender
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {doctor.gender || "Not provided"}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-slate-200 p-5">
          <button
            onClick={onClose}
            className="rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
