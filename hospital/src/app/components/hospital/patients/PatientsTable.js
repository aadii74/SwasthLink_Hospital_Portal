
"use client";

import { useMemo } from "react";
import PatientTableRow from "./PatientTableRow";
import { Users } from "lucide-react";

export default function PatientsTable({
  patients,
  loading,
  search,
  gender,
  bloodGroup,
  status,
  onView,
}) {
  // Search and filter patients
  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        (patient.name || "").toLowerCase().includes(searchTerm) ||
        (patient.id || "").toLowerCase().includes(searchTerm) ||
        (patient.phone || "").includes(searchTerm) ||
        (patient.email || "").toLowerCase().includes(searchTerm);

      const matchesGender =
        gender === "All" || patient.gender === gender;

      const matchesBloodGroup =
        bloodGroup === "All" ||
        patient.bloodGroup === bloodGroup;

      const matchesStatus =
        status === "All" || patient.status === status;

      return (
        matchesSearch &&
        matchesGender &&
        matchesBloodGroup &&
        matchesStatus
      );
    });
  }, [patients, search, gender, bloodGroup, status]);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

      {/* Table Header */}
      <div className="flex flex-col justify-between gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            All Patients
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage and view registered patient profiles.
          </p>
        </div>

        <span className="text-sm font-medium text-slate-500">
          Showing {filteredPatients.length} of {patients.length} patients
        </span>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center gap-3 px-5 py-16 text-sm text-slate-500">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
          Loading patients...
        </div>
      ) : filteredPatients.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Patient</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Gender</th>
                <th className="px-5 py-4">Blood Group</th>
                <th className="px-5 py-4">Registration</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.map((patient) => (
                <PatientTableRow
                  key={patient.id}
                  patient={patient}
                  onView={onView}
                />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <Users size={28} />
          </div>

          <h3 className="text-base font-semibold text-slate-800">
            No Patients Found
          </h3>

          <p className="mt-1 max-w-sm text-sm text-slate-500">
            No patients match your search or selected filters.
            Try changing your search criteria.
          </p>
        </div>
      )}
    </div>
  );
}
