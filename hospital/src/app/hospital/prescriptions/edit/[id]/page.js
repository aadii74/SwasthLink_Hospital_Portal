"use client";

import { Suspense } from "react";

import Link from "next/link";
import { useParams } from "next/navigation";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

import PrescriptionFormHeader from "@/app/components/hospital/prescriptions/PrescriptionFormHeader";
import PrescriptionForm from "@/app/components/hospital/prescriptions/PrescriptionForm";
import useApiData from "@/lib/hooks/useApiData";
import { prescriptionsApi } from "@/services/hospitalApi";

function EditPrescriptionContent() {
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
      <div className="mx-auto max-w-5xl space-y-6">

        {/* Page Header */}
        <PrescriptionFormHeader
          mode="edit"
          prescriptionId={prescription.id}
        />

        {/* Prescription Form */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 md:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800">
              Edit Prescription {prescription.id}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Update the medicines, diagnosis or follow-up details below.
            </p>
          </div>

          <PrescriptionForm
            mode="edit"
            initialData={prescription}
            prescriptionId={prescription.id}
          />
        </div>

      </div>
    </HospitalLayout>
  );
}

export default function EditPrescriptionPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-slate-500">Loading prescription details...</p>
        </div>
      }
    >
      <EditPrescriptionContent />
    </Suspense>
  );
}
