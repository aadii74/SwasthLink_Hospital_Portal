
import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

import AddPatientHeader from "@/app/components/hospital/patients/AddPatientHeader";
import PatientForm from "@/app/components/hospital/patients/PatientForm";

export default function AddPatientPage() {
  return (
    <HospitalLayout>
      <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">

        {/* Page Header */}
        <AddPatientHeader />

        {/* Patient Registration Form */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 md:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800">
              Patient Registration Form
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Fill in the required information to register a new patient.
            </p>
          </div>

          <PatientForm />
        </div>

      </div>
    </HospitalLayout>
  );
}
