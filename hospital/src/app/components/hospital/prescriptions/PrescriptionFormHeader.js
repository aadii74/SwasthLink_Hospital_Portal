"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  FilePenLine,
} from "lucide-react";

export default function PrescriptionFormHeader({ mode = "add", prescriptionId }) {
  const isEdit = mode === "edit";
  const Icon = isEdit ? FilePenLine : ClipboardList;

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
          href="/hospital/prescriptions"
          className="hover:text-blue-600"
        >
          Prescriptions
        </Link>

        <ArrowRight size={14} />

        <span className="font-medium text-blue-600">
          {isEdit ? `Edit ${prescriptionId}` : "Create Prescription"}
        </span>
      </div>

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <Icon size={23} />
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              {isEdit ? "Edit Prescription" : "Create Prescription"}
            </h1>
          </div>

          <p className="text-sm text-slate-500">
            {isEdit
              ? "Update the medicines and clinical details of this prescription."
              : "Add a new prescription for a patient registered at your hospital."}
          </p>
        </div>

        <Link
          href="/hospital/prescriptions"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <ArrowLeft size={17} />
          Back to Prescriptions
        </Link>
      </div>
    </section>
  );
}
