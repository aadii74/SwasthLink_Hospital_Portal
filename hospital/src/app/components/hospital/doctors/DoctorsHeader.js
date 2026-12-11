
"use client";

import Link from "next/link";
import { ArrowLeft, Plus, Stethoscope } from "lucide-react";

export default function DoctorsHeader() {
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

        <span className="font-medium text-blue-700">
          Doctors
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
              Doctors Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your hospital&apos;s doctors and their professional information.
            </p>
          </div>
        </div>

        <Link
          href="/hospital/doctors/add"
          className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          <Plus size={18} />
          Add New Doctor
        </Link>
      </div>
    </section>
  );
}
