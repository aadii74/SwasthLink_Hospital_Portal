"use client";

import { useState } from "react";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

import PatientsHeader from "@/app/components/hospital/patients/PatientsHeader";
import PatientsStats from "@/app/components/hospital/patients/PatientsStats";
import PatientsToolbar from "@/app/components/hospital/patients/PatientsToolbar";
import PatientsTable from "@/app/components/hospital/patients/PatientsTable";
import PatientDetailsModal from "@/app/components/hospital/patients/PatientDetailsModal";
import useApiData from "@/lib/hooks/useApiData";
import { patientsApi } from "@/services/hospitalApi";

export default function PatientsPage() {
  const { data, loading, error } = useApiData(() =>
    Promise.all([patientsApi.list(), patientsApi.stats()])
  );

  const patients = data?.[0]?.content ?? [];
  const stats = data?.[1] ?? null;

  // Filter states
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("All");
  const [bloodGroup, setBloodGroup] = useState("All");
  const [status, setStatus] = useState("All");

  // Selected patient for modal
  const [selectedPatient, setSelectedPatient] = useState(null);

  return (
    <HospitalLayout>
      <div className="space-y-6 p-4 md:p-6">

        {/* Page Header */}
        <PatientsHeader />

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Statistics */}
        <PatientsStats stats={stats} />

        {/* Search and Filters */}
        <PatientsToolbar
          search={search}
          setSearch={setSearch}
          gender={gender}
          setGender={setGender}
          bloodGroup={bloodGroup}
          setBloodGroup={setBloodGroup}
          status={status}
          setStatus={setStatus}
        />

        {/* Patients Table */}
        <PatientsTable
          patients={patients}
          loading={loading}
          search={search}
          gender={gender}
          bloodGroup={bloodGroup}
          status={status}
          onView={setSelectedPatient}
        />

        {/* Patient Details Modal */}
        <PatientDetailsModal
          patient={selectedPatient}
          onClose={() => setSelectedPatient(null)}
        />

      </div>
    </HospitalLayout>
  );
}
