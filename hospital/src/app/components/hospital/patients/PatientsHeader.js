
"use client";

import Link from "next/link";
import { ArrowLeft, Plus, Users } from "lucide-react";

export default function PatientsHeader() {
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

        <span className="font-medium text-slate-700">
          Patients
        </span>
      </div>

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Users size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Patient Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage patient profiles and access their health records.
            </p>
          </div>
        </div>

        {/* Add Patient Button */}
        <Link
          href="/hospital/patients/add"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Patient
        </Link>
      </div>
    </section>
  );
}
