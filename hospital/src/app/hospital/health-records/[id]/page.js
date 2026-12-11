"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  FileText,
  CalendarDays,
  User,
  Stethoscope,
  Download,
  ShieldCheck,
} from "lucide-react";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";
import useApiData from "@/lib/hooks/useApiData";
import {
  healthRecordsApi,
  saveBlob,
} from "@/services/hospitalApi";

function HealthRecordDetailsPageContent() {
  const params = useParams();
  const recordId = params.id;

  const { data: record, loading, error } = useApiData(() =>
    healthRecordsApi.get(recordId)
  );

  async function handleDownload() {
    if (!record?.hasDocument) return;

    try {
      const blob = await healthRecordsApi.downloadDocument(record.id);
      saveBlob(blob, record.documentName || `${record.id}.pdf`);
    } catch {
      // The user can retry from the button.
    }
  }

  if (loading) {
    return (
      <HospitalLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-slate-500">Loading health record...</p>
        </div>
      </HospitalLayout>
    );
  }

  if (error || !record) {
    return (
      <HospitalLayout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <FileText size={45} className="mb-4 text-slate-300" />

          <h2 className="text-2xl font-bold text-slate-800">
            Record Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || "The requested medical record does not exist."}
          </p>

          <Link
            href="/hospital/health-records"
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to Health Records
          </Link>
        </div>
      </HospitalLayout>
    );
  }

  return (
    <HospitalLayout>
      <div className="space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/hospital/health-records"
              className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
            >
              <ArrowLeft size={17} />
              Back to Health Records
            </Link>

            <h1 className="text-2xl font-bold text-slate-800">
              Medical Record Details
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Record ID: {record.id}
            </p>
          </div>

          <span className="w-fit rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            {record.status}
          </span>
        </div>

        {/* Record Information */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center gap-3 border-b border-slate-200 p-5">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <FileText size={25} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {record.title}
              </h2>

              <p className="text-sm text-slate-500">
                {record.type}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2">

            <InfoItem
              icon={User}
              label="Patient Name"
              value={record.patientName}
            />

            <InfoItem
              icon={FileText}
              label="Patient ID"
              value={record.patientId}
            />

            <InfoItem
              icon={Stethoscope}
              label="Attending Doctor"
              value={record.doctor}
            />

            <InfoItem
              icon={CalendarDays}
              label="Record Date"
              value={record.date}
            />

            <InfoItem
              icon={FileText}
              label="Record Type"
              value={record.type}
            />

            <InfoItem
              icon={ShieldCheck}
              label="Verification Status"
              value={record.status}
            />

          </div>
        </div>

        {/* Description */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-800">
            Medical Description
          </h2>

          <p className="text-sm leading-7 text-slate-600">
            {record.description || "No description recorded."}
          </p>
        </div>

        {/* Document */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-bold text-slate-800">
            Medical Document
          </h2>

          {record.hasDocument ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-5 py-10 text-center">
              <FileText size={42} className="text-blue-500" />

              <p className="font-semibold text-slate-700">
                {record.documentName || "Attached document"}
              </p>

              <p className="text-sm text-slate-500">
                {record.documentContentType || "Document"}
              </p>

              <button
                type="button"
                onClick={handleDownload}
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Download size={17} />
                Download Document
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-12 text-center">
              <FileText size={42} className="mb-3 text-slate-400" />

              <p className="font-semibold text-slate-700">
                No Document Attached
              </p>

              <p className="mt-1 text-sm text-slate-500">
                No document has been uploaded for this record.
              </p>
            </div>
          )}
        </div>

      </div>
    </HospitalLayout>
  );
}

export default function HealthRecordDetailsPage() {
  return (
    <Suspense
      fallback={
        <HospitalLayout>
          <div className="flex min-h-[60vh] items-center justify-center">
            <p className="text-sm text-slate-500">Loading health record...</p>
          </div>
        </HospitalLayout>
      }
    >
      <HealthRecordDetailsPageContent />
    </Suspense>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
        <Icon size={19} />
      </div>

      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-1 text-sm font-semibold text-slate-800">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}
