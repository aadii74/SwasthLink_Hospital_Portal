"use client";

import { Suspense } from "react";

import { useParams, useRouter } from "next/navigation";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

import PatientDetailsHeader from "@/app/components/hospital/patients/PatientDetailsHeader";
import PatientProfileCard from "@/app/components/hospital/patients/PatientProfileCard";
import PatientInformation from "@/app/components/hospital/patients/PatientInformation";
import PatientMedicalSummary from "@/app/components/hospital/patients/PatientMedicalSummary";
import PatientDetailsActions from "@/app/components/hospital/patients/PatientDetailsActions";
import useApiData from "@/lib/hooks/useApiData";
import { patientsApi } from "@/services/hospitalApi";

function PatientDetailsContent() {
  const { id } = useParams();
  const router = useRouter();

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

  if (!patient) {
    return (
      <HospitalLayout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
          <h2 className="text-2xl font-bold text-slate-800">
            Patient Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || `No patient exists with ID: ${id}`}
          </p>

          <button
            onClick={() => router.push("/hospital/patients")}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to Patients
          </button>
        </div>
      </HospitalLayout>
    );
  }

  return (
    <HospitalLayout>
      <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">

        {/* Header */}
        <PatientDetailsHeader patient={patient} />

        {/* Patient Profile */}
        <PatientProfileCard patient={patient} />

        {/* Patient Information */}
        <PatientInformation patient={patient} />

        {/* Medical Summary */}
        <PatientMedicalSummary patient={patient} />

        {/* Actions */}
        <PatientDetailsActions patient={patient} />

      </div>
    </HospitalLayout>
  );
}

export default function PatientDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-slate-500">Loading patient details...</p>
        </div>
      }
    >
      <PatientDetailsContent />
    </Suspense>
  );
}
