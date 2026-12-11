"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Edit,
  FileText,
} from "lucide-react";

export default function PatientDetailsActions({ patient }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <Link
          href="/hospital/patients"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Patients
        </Link>

        <div className="flex flex-wrap gap-3">

          <Link
            href={`/hospital/patients/edit/${encodeURIComponent(patient.id)}`}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Edit size={17} />
            Edit Patient
          </Link>

          <Link
            href={`/hospital/patients/${encodeURIComponent(patient.id)}/records`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <FileText size={17} />
            Health Records
          </Link>

        </div>
      </div>
    </div>
  );
}
