"use client";

import { Suspense, useMemo, useState } from "react";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Download, Eye, FileText, Search } from "lucide-react";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

import HealthRecordsHeader from "@/app/components/hospital/health-records/HealthRecordsHeader";
import HealthRecordsOverview from "@/app/components/hospital/health-records/HealthRecordsOverview";
import useApiData from "@/lib/hooks/useApiData";
import {
  healthRecordsApi,
  patientsApi,
  saveBlob,
} from "@/services/hospitalApi";

const statusStyles = {
  Verified: "bg-green-100 text-green-700",
  Available: "bg-blue-100 text-blue-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Archived: "bg-slate-100 text-slate-600",
};

function HealthRecordsContent() {
  const { id } = useParams();
  const router = useRouter();

  const { data, loading, error } = useApiData(() =>
    Promise.all([
      patientsApi.get(id),
      healthRecordsApi.list({ patientId: id, size: 100 }),
    ])
  );

  const patient = data?.[0];
  const records = useMemo(() => data?.[1]?.content ?? [], [data]);

  const [search, setSearch] = useState("");
  const [recordType, setRecordType] = useState("All");
  const [downloadError, setDownloadError] = useState("");

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const term = search.toLowerCase();

      const matchesSearch =
        (record.title || "").toLowerCase().includes(term) ||
        (record.doctor || "").toLowerCase().includes(term) ||
        (record.id || "").toLowerCase().includes(term);

      const matchesType =
        recordType === "All" || record.type === recordType;

      return matchesSearch && matchesType;
    });
  }, [records, search, recordType]);

  const handleDownload = async (record) => {
    if (!record.hasDocument) {
      setDownloadError("No document is attached to this record.");
      return;
    }

    try {
      setDownloadError("");
      const blob = await healthRecordsApi.downloadDocument(record.id);
      saveBlob(blob, record.documentName || `${record.id}.pdf`);
    } catch (requestError) {
      setDownloadError(
        requestError.message || "Unable to download the document."
      );
    }
  };

  if (loading) {
    return (
      <HospitalLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-sm text-slate-500">Loading health records...</p>
        </div>
      </HospitalLayout>
    );
  }

  if (!patient) {
    return (
      <HospitalLayout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-bold text-slate-800">
            Patient Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || "No patient record was found."}
          </p>

          <button
            onClick={() => router.push("/hospital/patients")}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to Patients
          </button>
        </div>
      </HospitalLayout>
    );
  }

  return (
    <HospitalLayout>
      <div className="space-y-6">
        <HealthRecordsHeader patient={patient} />

        <HealthRecordsOverview patient={patient} records={records} />

        {(error || downloadError) && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {downloadError || error}
          </div>
        )}

        {/* Search and Filters */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="relative">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search record, doctor or ID..."
                className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={recordType}
              onChange={(event) => setRecordType(event.target.value)}
              className="rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All Record Types</option>
              <option value="Prescription">Prescription</option>
              <option value="Diagnosis">Diagnosis</option>
              <option value="Lab Report">Lab Report</option>
              <option value="Imaging">Imaging</option>
              <option value="Discharge Summary">Discharge Summary</option>
            </select>
          </div>
        </div>

        {/* Records Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Medical Records
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View the patient&apos;s medical history and documents.
              </p>
            </div>

            <span className="text-sm font-medium text-slate-500">
              Showing {filteredRecords.length} of {records.length} records
            </span>
          </div>

          {filteredRecords.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] text-left">
                <thead className="bg-slate-50">
                  <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-4">Record</th>
                    <th className="px-5 py-4">Type</th>
                    <th className="px-5 py-4">Doctor</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredRecords.map((record) => (
                    <tr
                      key={record.id}
                      className="border-b border-slate-100 transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-800">
                          {record.title}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {record.id}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {record.type}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {record.doctor || "—"}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {record.date || "—"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                            statusStyles[record.status] ||
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-3">
                          <Link
                            href={`/hospital/health-records/${record.id}`}
                            title="View Medical Record"
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Eye size={19} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleDownload(record)}
                            title="Download Record"
                            className="text-slate-500 hover:text-blue-600"
                          >
                            <Download size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
              <FileText size={35} className="mb-3 text-slate-300" />

              <p className="font-semibold text-slate-700">
                No records found
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Add the first medical record for this patient.
              </p>
            </div>
          )}
        </div>
      </div>
    </HospitalLayout>
  );
}

export default function HealthRecordsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-slate-500">Loading health records...</p>
        </div>
      }
    >
      <HealthRecordsContent />
    </Suspense>
  );
}
