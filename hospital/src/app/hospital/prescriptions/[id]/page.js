"use client";

import { Suspense } from "react";

import Link from "next/link";
import { useParams } from "next/navigation";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

import PrescriptionDetailsHeader from "@/app/components/hospital/prescriptions/PrescriptionDetailsHeader";
import PrescriptionInformation from "@/app/components/hospital/prescriptions/PrescriptionInformation";
import PrescriptionMedicinesTable from "@/app/components/hospital/prescriptions/PrescriptionMedicinesTable";
import PrescriptionNotes from "@/app/components/hospital/prescriptions/PrescriptionNotes";
import useApiData from "@/lib/hooks/useApiData";
import { prescriptionsApi } from "@/services/hospitalApi";

function PrescriptionDetailsContent() {
  const { id } = useParams();

  const { data: prescription, loading, error } = useApiData(() =>
    prescriptionsApi.get(id)
  );

  if (loading) {
    return (
      <HospitalLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-sm text-slate-500">
            Loading prescription details...
          </p>
        </div>
      </HospitalLayout>
    );
  }

  if (!prescription) {
    return (
      <HospitalLayout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-bold text-slate-800">
            Prescription Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || `No prescription exists with ID: ${id}`}
          </p>

          <Link
            href="/hospital/prescriptions"
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to Prescriptions
          </Link>
        </div>
      </HospitalLayout>
    );
  }

  return (
    <HospitalLayout>
      <div className="mx-auto max-w-6xl space-y-6">

        {/* Header */}
        <PrescriptionDetailsHeader prescription={prescription} />

        {/* Prescription Information */}
        <PrescriptionInformation prescription={prescription} />

        {/* Medicines */}
        <PrescriptionMedicinesTable prescription={prescription} />

        {/* Notes & Safety */}
        <PrescriptionNotes prescription={prescription} />

      </div>
    </HospitalLayout>
  );
}

export default function PrescriptionDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-slate-500">Loading prescription details...</p>
        </div>
      }
    >
      <PrescriptionDetailsContent />
    </Suspense>
  );
}
