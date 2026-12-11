
"use client";

import Link from "next/link";
import { ArrowLeft, UserRound, Pencil } from "lucide-react";

export default function EditPatientHeader({ patientName }) {
  return (
    <section className="space-y-4">

      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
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

        <span className="font-medium text-slate-800">
          Edit Patient
        </span>
      </div>

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Pencil size={23} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Edit Patient
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Update information for {patientName || "this patient"}
            </p>
          </div>
        </div>

        {/* Back Button */}
        <Link
          href="/hospital/patients"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          <ArrowLeft size={17} />
          Back to Patients
        </Link>

      </div>

    </section>
  );
}
