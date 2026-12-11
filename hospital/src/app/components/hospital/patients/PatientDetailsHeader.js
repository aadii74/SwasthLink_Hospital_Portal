"use client";

import Link from "next/link";
import { ArrowRight, UserRound } from "lucide-react";

import PatientStatusBadge from "./PatientStatusBadge";

export default function PatientDetailsHeader({ patient }) {
  return (
    <section className="space-y-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link
          href="/hospital/dashboard"
          className="hover:text-blue-600"
        >
          Dashboard
        </Link>

        <ArrowRight size={14} />

        <Link
          href="/hospital/patients"
          className="hover:text-blue-600"
        >
          Patients
        </Link>

        <ArrowRight size={14} />

        <span className="font-medium text-blue-600">
          {patient.id}
        </span>
      </div>

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <UserRound size={23} />
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              {patient.name}
            </h1>
          </div>

          <p className="text-sm text-slate-500">
            Patient profile and medical information.
          </p>
        </div>

        <PatientStatusBadge status={patient.status} />
      </div>
    </section>
  );
}
