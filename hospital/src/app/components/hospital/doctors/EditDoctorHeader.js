
"use client";

import Link from "next/link";
import { ArrowLeft, Pencil, Stethoscope } from "lucide-react";

export default function EditDoctorHeader({ doctorName }) {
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
          href="/hospital/doctors"
          className="hover:text-blue-700"
        >
          Doctors
        </Link>

        <span>/</span>

        <span className="font-medium text-blue-700">
          Edit Doctor
        </span>
      </div>

      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Stethoscope size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[#10145f]">
              Edit Doctor
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Update professional and personal information.
            </p>

            {doctorName && (
              <p className="mt-1 text-sm font-semibold text-blue-700">
                {doctorName}
              </p>
            )}
          </div>
        </div>

        <Link
          href="/hospital/doctors"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <ArrowLeft size={16} />
          Back to Doctors
        </Link>
      </div>
    </section>
  );
}
