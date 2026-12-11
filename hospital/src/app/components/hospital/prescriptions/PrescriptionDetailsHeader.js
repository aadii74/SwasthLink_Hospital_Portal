"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ClipboardList,
  Pencil,
  Printer,
} from "lucide-react";

import PrescriptionStatusBadge from "./PrescriptionStatusBadge";

export default function PrescriptionDetailsHeader({ prescription }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="space-y-4">
      {/* Back link */}
      <Link
        href="/hospital/prescriptions"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
      >
        <ArrowLeft size={17} />
        Back to Prescriptions
      </Link>

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <ClipboardList size={23} />
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              Prescription Details
            </h1>
          </div>

          <p className="text-sm text-slate-500">
            Prescription ID: {prescription.id}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <PrescriptionStatusBadge status={prescription.status} />

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <Printer size={17} />
            Print
          </button>

          <Link
            href={`/hospital/prescriptions/edit/${prescription.id}`}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Pencil size={17} />
            Edit Prescription
          </Link>
        </div>
      </div>
    </section>
  );
}
