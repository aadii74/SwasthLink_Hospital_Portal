
import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";
import AddDoctorHeader from "@/app/components/hospital/doctors/AddDoctorHeader";
import DoctorForm from "@/app/components/hospital/doctors/DoctorForm";

export default function AddDoctorPage() {
  return (
    <HospitalLayout>
      <div className="mx-auto max-w-5xl space-y-6">
        <AddDoctorHeader />
        <DoctorForm />
      </div>
    </HospitalLayout>
  );
}
