"use client";

import { Suspense } from "react";

import Link from "next/link";
import { useParams } from "next/navigation";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

import AddHealthRecordHeader from "@/app/components/hospital/health-records/AddHealthRecordHeader";
import HealthRecordForm from "@/app/components/hospital/health-records/HealthRecordForm";
import useApiData from "@/lib/hooks/useApiData";
import { patientsApi } from "@/services/hospitalApi";

function AddHealthRecordContent() {
  const { id } = useParams();

  const { data: patient, loading, error } = useApiData(() =>
    patientsApi.get(id)
  );

  if (loading) {
    return (
      <HospitalLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-sm text-slate-500">Loading patient details...</p>
        </div>
      </HospitalLayout>
    );
  }

  return (
    <HospitalLayout>
      <div className="space-y-6">
        {patient ? (
          <>
            <AddHealthRecordHeader patient={patient} />

            <HealthRecordForm patient={patient} />
          </>
        ) : (
          <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
            <h2 className="text-2xl font-bold text-slate-800">
              Patient Not Found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {error ||
                "The patient record you are trying to access does not exist."}
            </p>

            <Link
              href="/hospital/patients"
              className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Back to Patients
            </Link>
          </div>
        )}
      </div>
    </HospitalLayout>
  );
}

export default function AddHealthRecordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-slate-500">Loading patient details...</p>
        </div>
      }
    >
      <AddHealthRecordContent />
    </Suspense>
  );
}
