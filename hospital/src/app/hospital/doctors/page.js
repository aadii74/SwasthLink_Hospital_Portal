"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

import DoctorsHeader from "@/app/components/hospital/doctors/DoctorsHeader";
import DoctorsStats from "@/app/components/hospital/doctors/DoctorsStats";
import DoctorsToolbar from "@/app/components/hospital/doctors/DoctorsToolbar";
import DoctorsTable from "@/app/components/hospital/doctors/DoctorsTable";
import DoctorDetailsModal from "@/app/components/hospital/doctors/DoctorDetailsModal";
import useApiData from "@/lib/hooks/useApiData";
import { doctorsApi } from "@/services/hospitalApi";

export default function DoctorsPage() {
  const router = useRouter();

  const { data, loading, error, reload } = useApiData(() =>
    Promise.all([doctorsApi.list(), doctorsApi.stats()])
  );

  const doctors = data?.[0]?.content ?? [];
  const stats = data?.[1] ?? null;

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [status, setStatus] = useState("All Status");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [actionError, setActionError] = useState("");

  const handleView = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const handleEdit = (doctor) => {
    router.push(`/hospital/doctors/edit/${doctor.id}`);
  };

  const handleDelete = async (doctor) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${doctor.name}?`
    );

    if (!confirmed) return;

    setActionError("");

    try {
      await doctorsApi.remove(doctor.id);
      await reload();
    } catch (requestError) {
      setActionError(
        requestError.message || "Unable to delete the doctor."
      );
    }
  };

  return (
    <HospitalLayout>
      <div className="mx-auto max-w-7xl space-y-6">
        <DoctorsHeader />

        {(error || actionError) && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {actionError || error}
          </div>
        )}

        <DoctorsStats stats={stats} />

        <DoctorsToolbar
          search={search}
          setSearch={setSearch}
          department={department}
          setDepartment={setDepartment}
          status={status}
          setStatus={setStatus}
        />

        <DoctorsTable
          doctors={doctors}
          loading={loading}
          search={search}
          department={department}
          status={status}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <DoctorDetailsModal
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
        />
      </div>
    </HospitalLayout>
  );
}
