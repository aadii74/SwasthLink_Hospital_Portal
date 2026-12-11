
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  FilePlus2,
  FolderHeart,
} from "lucide-react";

export default function AddHealthRecordHeader({ patient }) {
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
          href={`/hospital/patients/${patient.id}/records`}
          className="hover:text-blue-600"
        >
          Health Records
        </Link>

        <span>/</span>

        <span className="font-medium text-slate-800">
          Add Record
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
              Add Medical Record
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Upload a new medical record for{" "}
              <span className="font-semibold text-slate-700">
                {patient.name}
              </span>
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Patient ID: {patient.id}
            </p>
          </div>
        </div>

        <Link
          href={`/hospital/patients/${patient.id}/records`}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <ArrowLeft size={17} />
          Back to Records
        </Link>
      </div>

      {/* Information */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <FilePlus2 size={20} className="mt-0.5 shrink-0 text-blue-600" />

        <p className="text-sm leading-6 text-blue-800">
          Add accurate medical information and upload the relevant
          document. Patient authorization and secure access rules
          must be enforced by the backend.
        </p>
      </div>
    </section>
  );
}
