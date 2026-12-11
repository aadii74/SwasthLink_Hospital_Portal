"use client";

import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";
import EditDoctorHeader from "@/app/components/hospital/doctors/EditDoctorHeader";
import EditDoctorForm from "@/app/components/hospital/doctors/EditDoctorForm";
import useApiData from "@/lib/hooks/useApiData";
import { doctorsApi } from "@/services/hospitalApi";

function EditDoctorPageContent() {
  const params = useParams();
  const router = useRouter();

  const doctorId = params.id;

  const { data: doctor, loading, error } = useApiData(() =>
    doctorsApi.get(doctorId)
  );

  if (loading) {
    return (
      <HospitalLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-slate-500">Loading doctor details...</p>
        </div>
      </HospitalLayout>
    );
  }

  if (error || !doctor) {
    return (
      <HospitalLayout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-bold text-slate-800">
            Doctor Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || "The doctor you are trying to edit does not exist."}
          </p>

          <button
            onClick={() => router.push("/hospital/doctors")}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to Doctors
          </button>
        </div>
      </HospitalLayout>
    );
  }

  return (
    <HospitalLayout>
      <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
        <EditDoctorHeader doctorName={doctor.name} />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          <div className="mb-6 border-b border-slate-100 pb-5">
            <h2 className="text-lg font-bold text-slate-800">
              Update Doctor Information
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Doctor ID: {doctor.id}
            </p>
          </div>

          <EditDoctorForm doctor={doctor} />
        </div>
      </div>
    </HospitalLayout>
  );
}

export default function EditDoctorPage() {
  return (
    <Suspense
      fallback={
        <HospitalLayout>
          <div className="flex min-h-[60vh] items-center justify-center">
            <p className="text-sm text-slate-500">Loading doctor details...</p>
          </div>
        </HospitalLayout>
      }
    >
      <EditDoctorPageContent />
    </Suspense>
  );
}
