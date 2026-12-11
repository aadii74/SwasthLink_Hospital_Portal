"use client";

import {
  CalendarDays,
  CalendarCheck,
  ClipboardList,
  Stethoscope,
  UserRound,
} from "lucide-react";

export default function PrescriptionInformation({ prescription }) {
  const details = [
    {
      label: "Patient",
      value: prescription.patientName,
      hint: `${prescription.patientId} • ${prescription.patientGender}, ${prescription.patientAge}`,
      icon: UserRound,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Consulting Doctor",
      value: prescription.doctor,
      hint: prescription.department,
      icon: Stethoscope,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      label: "Prescription Date",
      value: prescription.date,
      hint: `${prescription.type} prescription`,
      icon: CalendarDays,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      label: "Follow-up Date",
      value: prescription.followUpDate || "Not scheduled",
      hint: "Next consultation",
      icon: CalendarCheck,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
  ];

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 p-5">
        <h2 className="text-lg font-bold text-slate-800">
          Prescription Information
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Patient, doctor and consultation details.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 xl:grid-cols-4">
        {details.map((detail) => {
          const Icon = detail.icon;

          return (
            <div
              key={detail.label}
              className="rounded-lg border border-slate-100 bg-slate-50 p-4"
            >
              <div className={`inline-flex rounded-lg p-2 ${detail.iconBg}`}>
                <Icon size={19} className={detail.iconColor} />
              </div>

              <p className="mt-3 text-xs font-medium text-slate-500">
                {detail.label}
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {detail.value}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {detail.hint}
              </p>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-100 p-5">
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ClipboardList size={20} className="mt-0.5 shrink-0 text-blue-600" />

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Diagnosis
            </p>

            <p className="mt-1 text-sm leading-6 text-slate-700">
              {prescription.diagnosis || "No diagnosis recorded."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
