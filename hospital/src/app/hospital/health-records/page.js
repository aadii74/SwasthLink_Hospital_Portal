"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  FileText,
  Eye,
  Download,
  ClipboardList,
  Pill,
  Activity,
  CalendarDays,
} from "lucide-react";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";
import useApiData from "@/lib/hooks/useApiData";
import {
  healthRecordsApi,
  saveBlob,
} from "@/services/hospitalApi";

const statusStyles = {
  Verified: "bg-green-100 text-green-700",
  Available: "bg-blue-100 text-blue-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Archived: "bg-slate-100 text-slate-600",
};

export default function HealthRecordsPage() {
  const { data, loading, error } = useApiData(() =>
    healthRecordsApi.list({ size: 100 })
  );

  const [downloadError, setDownloadError] = useState("");

  const records = useMemo(() => data?.content ?? [], [data]);

  const [search, setSearch] = useState("");
  const [recordType, setRecordType] = useState("All");
  const [status, setStatus] = useState("All");

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const term = search.toLowerCase();

      const matchesSearch =
        (record.patientName || "").toLowerCase().includes(term) ||
        (record.patientId || "").toLowerCase().includes(term) ||
        (record.title || "").toLowerCase().includes(term) ||
        (record.doctor || "").toLowerCase().includes(term) ||
        (record.id || "").toLowerCase().includes(term);

      const matchesType =
        recordType === "All" || record.type === recordType;

      const matchesStatus =
        status === "All" || record.status === status;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [records, search, recordType, status]);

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

  return (
    <HospitalLayout>
      <div className="space-y-6">

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <span>Dashboard</span>
              <span>/</span>
              <span className="font-medium text-blue-600">
                Health Records
              </span>
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              Health Records
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage and view patient medical records.
            </p>
          </div>

          <Link
            href="/hospital/patients"
            className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700"
          >
            <ClipboardList size={19} />
            All Patient Records
          </Link>
        </div>

        {(error || downloadError) && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {downloadError || error}
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Records"
            value={records.length}
            icon={FileText}
            color="blue"
          />

          <StatCard
            title="Prescriptions"
            value={records.filter((r) => r.type === "Prescription").length}
            icon={Pill}
            color="purple"
          />

          <StatCard
            title="Diagnoses"
            value={records.filter((r) => r.type === "Diagnosis").length}
            icon={Activity}
            color="green"
          />

          <StatCard
            title="Pending Records"
            value={records.filter((r) => r.status === "Pending").length}
            icon={CalendarDays}
            color="orange"
          />

        </div>

        {/* Search and Filters */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            <div className="relative">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patient, record, doctor..."
                className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={recordType}
              onChange={(e) => setRecordType(e.target.value)}
              className="rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All Record Types</option>
              <option value="Prescription">Prescription</option>
              <option value="Diagnosis">Diagnosis</option>
              <option value="Lab Report">Lab Report</option>
              <option value="Imaging">Imaging</option>
              <option value="Discharge Summary">Discharge Summary</option>
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Verified">Verified</option>
              <option value="Available">Available</option>
              <option value="Pending">Pending</option>
              <option value="Archived">Archived</option>
            </select>

          </div>
        </div>

        {/* Records Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                All Medical Records
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View records registered under this hospital.
              </p>
            </div>

            <span className="text-sm text-slate-500">
              Showing {filteredRecords.length} of {records.length} records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Record</th>
                  <th className="px-5 py-4">Patient</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Doctor</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading && (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center text-sm text-slate-500">
                      Loading health records...
                    </td>
                  </tr>
                )}

                {!loading && filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {record.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {record.id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-700">
                        {record.patientName}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {record.patientId}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.type}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.doctor}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.date}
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

                {!loading && filteredRecords.length === 0 && (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center">
                      <FileText
                        size={35}
                        className="mx-auto mb-3 text-slate-300"
                      />
                      <p className="font-semibold text-slate-700">
                        No records found
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        Try changing your search or filters.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </HospitalLayout>
  );
}

function StatCard({ title, value, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}
