
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  FilePlus2,
  FolderHeart,
} from "lucide-react";

export default function HealthRecordsHeader({ patient }) {
  return (
    <section className="space-y-4">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link
          href="/hospital/dashboard"
          className="hover:text-blue-600"
        >
          Dashboard
        </Link>

        <span>/</span>

        <Link
          href="/hospital/patients"
          className="hover:text-blue-600"
        >
          Patients
        </Link>

        <span>/</span>

        <Link
          href={`/hospital/patients/details/${patient.id}`}
          className="hover:text-blue-600"
        >
          {patient.name}
        </Link>

        <span>/</span>

        <span className="font-medium text-slate-800">
          Health Records
        </span>
      </div>

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <FolderHeart size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Health Records
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Medical history and records of{" "}
              <span className="font-semibold text-slate-700">
                {patient.name}
              </span>
              {" "}({patient.id})
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={`/hospital/patients/details/${patient.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <ArrowLeft size={17} />
            Patient Profile
          </Link>

          <Link
            href={`/hospital/patients/${patient.id}/records/add`}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <FilePlus2 size={17} />
            Add Record
          </Link>
        </div>
      </div>
    </section>
  );
}
