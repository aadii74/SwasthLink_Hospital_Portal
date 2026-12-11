import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

import PrescriptionFormHeader from "@/app/components/hospital/prescriptions/PrescriptionFormHeader";
import PrescriptionForm from "@/app/components/hospital/prescriptions/PrescriptionForm";

export default function AddPrescriptionPage() {
  return (
    <HospitalLayout>
      <div className="mx-auto max-w-5xl space-y-6">

        {/* Page Header */}
        <PrescriptionFormHeader mode="add" />

        {/* Prescription Form */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 md:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800">
              New Prescription
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Fill in the patient, medicines and clinical details to create a prescription.
            </p>
          </div>

          <PrescriptionForm mode="add" />
        </div>

      </div>
    </HospitalLayout>
  );
}
