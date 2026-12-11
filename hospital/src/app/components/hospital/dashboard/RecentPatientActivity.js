"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ClipboardList } from "lucide-react";

import PatientActivityRow from "./PatientActivityRow";
import useApiData from "@/lib/hooks/useApiData";
import {
  healthRecordsApi,
  prescriptionsApi,
} from "@/services/hospitalApi";

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function RecentPatientActivity() {
  const [selectedPatient, setSelectedPatient] = useState(null);

  const { data, loading, error } = useApiData(() =>
    Promise.all([
      prescriptionsApi.list({ size: 5 }),
      healthRecordsApi.list({ size: 5 }),
    ])
  );

  const prescriptions = data?.[0]?.content ?? [];
  const healthRecords = data?.[1]?.content ?? [];

  const activities = [
    ...prescriptions.map((prescription) => ({
      patientId: prescription.patientId,
      patientName: prescription.patientName,
      recordType: "Prescription",
      doctorName: prescription.doctor,
      date: formatDate(prescription.date || prescription.createdAt),
      status: prescription.status,
      sortKey: new Date(
        prescription.createdAt || prescription.date || 0
      ).getTime(),
    })),
    ...healthRecords.map((record) => ({
      patientId: record.patientId,
      patientName: record.patientName,
      recordType: record.type || "Medical Record",
      doctorName: record.doctor,
      date: formatDate(record.date || record.createdAt),
      status: record.status,
      sortKey: new Date(record.createdAt || record.date || 0).getTime(),
    })),
  ]
    .sort((a, b) => b.sortKey - a.sortKey)
    .slice(0, 5);

  return (
    <section className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
        <div>
          <h2 className="text-lg font-bold text-[#10145f]">
            Recent Patient Activity
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Latest patient records and updates
          </p>
        </div>

        <Link
          href="/hospital/health-records"
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-4 py-4">Patient</th>
              <th className="px-4 py-4">Record Type</th>
              <th className="px-4 py-4">Doctor</th>
              <th className="px-4 py-4">Date</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-500">
                  Loading recent activity...
                </td>
              </tr>
            )}

            {!loading && activities.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-500">
                  {error
                    ? "Unable to load recent activity."
                    : "No patient activity recorded yet."}
                </td>
              </tr>
            )}

            {!loading &&
              activities.map((activity, index) => (
                <PatientActivityRow
                  key={`${activity.recordType}-${activity.patientId}-${index}`}
                  {...activity}
                  onView={() => setSelectedPatient(activity)}
                />
              ))}
          </tbody>
        </table>
      </div>

      {/* Empty footer */}
      <div className="flex items-center gap-2 border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
        <ClipboardList size={15} />
        Showing {activities.length} recent activities
      </div>

      {/* Patient details dialog */}
      {selectedPatient && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setSelectedPatient(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="patient-dialog-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <h3
              id="patient-dialog-title"
              className="text-lg font-bold text-[#10145f]"
            >
              Patient Details
            </h3>

            <div className="mt-5 space-y-3 text-sm">
              <p><strong>Patient:</strong> {selectedPatient.patientName}</p>
              <p><strong>Patient ID:</strong> {selectedPatient.patientId}</p>
              <p><strong>Record:</strong> {selectedPatient.recordType}</p>
              <p><strong>Doctor:</strong> {selectedPatient.doctorName}</p>
              <p><strong>Date:</strong> {selectedPatient.date}</p>
              <p><strong>Status:</strong> {selectedPatient.status}</p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedPatient(null)}
              className="mt-6 w-full rounded-xl bg-[#10145f] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-900"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
