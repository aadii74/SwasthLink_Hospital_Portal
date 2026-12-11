
"use client";

import Link from "next/link";
import { ArrowLeft, UserPlus } from "lucide-react";

export default function AddPatientHeader() {
  return (
    <section className="space-y-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link
          href="/hospital/dashboard"
          className="hover:text-blue-700"
        >
          Dashboard
        </Link>

        <span>/</span>

        <Link
          href="/hospital/patients"
          className="hover:text-blue-700"
        >
          Patients
        </Link>

        <span>/</span>

        <span className="font-medium text-slate-700">
          Add Patient
        </span>
      </div>

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <UserPlus size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Register New Patient
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Add a new patient profile to your hospital.
            </p>
          </div>
        </div>

        {/* Back Button */}
        <Link
          href="/hospital/patients"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <ArrowLeft size={17} />
          Back to Patients
        </Link>
      </div>
    </section>
  );
}
