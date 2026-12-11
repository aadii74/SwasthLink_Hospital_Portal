"use client";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";
import PrescriptionsHeader from "@/app/components/hospital/prescriptions/PrescriptionsHeader";
import PrescriptionsStats from "@/app/components/hospital/prescriptions/PrescriptionsStats";
import PrescriptionsList from "@/app/components/hospital/prescriptions/PrescriptionsList";
import useApiData from "@/lib/hooks/useApiData";
import { prescriptionsApi } from "@/services/hospitalApi";

export default function PrescriptionsPage() {
  const { data, loading, error } = useApiData(() =>
    prescriptionsApi.list({ size: 100 })
  );

  const prescriptions = data?.content ?? [];

  return (
    <HospitalLayout>
      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        {/* Page Header */}
        <PrescriptionsHeader />

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Statistics */}
        <PrescriptionsStats prescriptions={prescriptions} />

        {/* Prescriptions List */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              All Prescriptions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage prescriptions issued by your hospital.
            </p>
          </div>

          <PrescriptionsList
            prescriptions={prescriptions}
            loading={loading}
          />
        </section>
      </div>
    </HospitalLayout>
  );
}
