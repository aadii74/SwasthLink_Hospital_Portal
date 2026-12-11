"use client";

import {
  FileText,
  Pill,
  Activity,
  Droplet,
} from "lucide-react";

export default function HealthRecordsOverview({ patient, records = [] }) {
  const stats = [
    {
      title: "Total Records",
      value: records.length,
      description: "Medical documents",
      icon: FileText,
      bg: "bg-blue-50",
      text: "text-blue-600",
    },
    {
      title: "Prescriptions",
      value: records.filter((record) => record.type === "Prescription")
        .length,
      description: "Prescribed treatments",
      icon: Pill,
      bg: "bg-purple-50",
      text: "text-purple-600",
    },
    {
      title: "Diagnoses",
      value: records.filter((record) => record.type === "Diagnosis")
        .length,
      description: "Recorded conditions",
      icon: Activity,
      bg: "bg-orange-50",
      text: "text-orange-600",
    },
  ];

  return (
    <section className="space-y-4">
      {/* Patient Summary */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Patient Overview
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-800">
              {patient.name}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Patient ID: {patient.id}
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-lg bg-red-50 px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Droplet size={21} />
            </div>

            <div>
              <p className="text-xs text-slate-500">
                Blood Group
              </p>

              <p className="text-lg font-bold text-red-600">
                {patient.bloodGroup || "—"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-slate-800">
                    {stat.value}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {stat.description}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg} ${stat.text}`}
                >
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
