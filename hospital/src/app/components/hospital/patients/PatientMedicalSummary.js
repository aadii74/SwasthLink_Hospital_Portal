"use client";

import {
  Activity,
  CalendarDays,
  ClipboardList,
  Droplet,
  ShieldAlert,
} from "lucide-react";

export default function PatientMedicalSummary({ patient }) {
  const summary = [
    {
      title: "Blood Group",
      value: patient.bloodGroup,
      icon: Droplet,
      iconBg: "bg-red-50",
      iconColor: "text-red-600",
    },
    {
      title: "Allergies",
      value: patient.allergies,
      icon: ShieldAlert,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      title: "Medical Conditions",
      value: patient.medicalConditions,
      icon: Activity,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      title: "Registration Date",
      value: patient.registrationDate,
      icon: CalendarDays,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
  ];

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
          <ClipboardList size={22} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Medical Summary
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Important medical information recorded for this patient.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-lg border border-slate-100 bg-slate-50 p-4"
            >
              <div
                className={`inline-flex rounded-lg p-2 ${item.iconBg}`}
              >
                <Icon size={19} className={item.iconColor} />
              </div>

              <p className="mt-3 text-xs font-medium text-slate-500">
                {item.title}
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {item.value || "Not available"}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <ShieldAlert
          size={21}
          className="shrink-0 text-blue-600"
        />

        <p className="text-xs leading-5 text-blue-800">
          Medical details are shown in read-only mode. Any change to this
          record must be made through an authorized medical workflow.
        </p>
      </div>
    </section>
  );
}
