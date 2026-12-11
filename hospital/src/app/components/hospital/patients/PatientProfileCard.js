"use client";

import {
  CalendarDays,
  Droplet,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";

import PatientStatusBadge from "./PatientStatusBadge";

export default function PatientProfileCard({ patient }) {
  const initials = patient.name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  const quickInfo = [
    {
      label: "Phone",
      value: patient.phone,
      icon: Phone,
    },
    {
      label: "Email",
      value: patient.email,
      icon: Mail,
    },
    {
      label: "Blood Group",
      value: patient.bloodGroup,
      icon: Droplet,
    },
    {
      label: "Registered On",
      value: patient.registrationDate,
      icon: CalendarDays,
    },
  ];

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-5 bg-blue-50/60 p-5 sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold text-slate-800">
              {patient.name}
            </h2>

            <PatientStatusBadge status={patient.status} />
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Patient ID: {patient.id}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <UserRound size={15} className="text-slate-400" />
              {patient.gender}
            </span>

            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={15} className="text-slate-400" />
              {patient.dateOfBirth}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 xl:grid-cols-4">
        {quickInfo.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                <Icon size={17} />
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
    </section>
  );
}
