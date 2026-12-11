
"use client";

import { useMemo } from "react";
import { Users } from "lucide-react";
import DoctorTableRow from "./DoctorTableRow";

export default function DoctorsTable({
  doctors,
  loading,
  search,
  department,
  status,
  onView,
  onEdit,
  onDelete,
}) {
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        (doctor.name || "").toLowerCase().includes(searchTerm) ||
        (doctor.email || "").toLowerCase().includes(searchTerm) ||
        (doctor.id || "").toLowerCase().includes(searchTerm);

      const matchesDepartment =
        department === "All Departments" ||
        doctor.department === department;

      const matchesStatus =
        status === "All Status" ||
        doctor.status === status;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [doctors, search, department, status]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Table Header */}
      <div className="flex flex-col gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#10145f]">
            Doctors Directory
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            View and manage registered doctors.
          </p>
        </div>

        <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
          {filteredDoctors.length} Doctors Found
        </span>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-5 py-4">Doctor</th>
              <th className="px-5 py-4">Contact</th>
              <th className="px-5 py-4">Specialization</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Experience</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="px-5 py-14 text-center text-sm text-slate-500">
                  Loading doctors...
                </td>
              </tr>
            ) : filteredDoctors.length > 0 ? (
              filteredDoctors.map((doctor) => (
                <DoctorTableRow
                  key={doctor.id}
                  doctor={doctor}
                  onView={onView}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-5 py-14 text-center">
                  <div className="flex flex-col items-center">
                    <Users size={35} className="mb-3 text-slate-300" />

                    <p className="font-semibold text-slate-700">
                      No doctors found
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      Try changing your search or filters.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
