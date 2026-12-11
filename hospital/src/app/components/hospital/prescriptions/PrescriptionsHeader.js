
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  Plus,
} from "lucide-react";

export default function PrescriptionsHeader() {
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

        <span className="font-medium text-blue-600">
          Prescriptions
        </span>
      </div>

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <ClipboardList size={23} />
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              Prescriptions
            </h1>
          </div>

          <p className="text-sm text-slate-500">
            Create, manage and view patient prescriptions.
          </p>
        </div>

        {/* Add Prescription */}
        <Link
          href="/hospital/prescriptions/add"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={19} />
          Create Prescription
        </Link>
      </div>
    </section>
  );
}
