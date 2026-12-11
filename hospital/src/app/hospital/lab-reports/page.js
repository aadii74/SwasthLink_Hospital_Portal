"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle,
  Clock,
  Download,
  Eye,
  FlaskConical,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  TriangleAlert,
  Upload,
  User,
  X,
} from "lucide-react";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";
import useApiData from "@/lib/hooks/useApiData";
import {
  labReportsApi,
  patientsApi,
  saveBlob,
} from "@/services/hospitalApi";

const statusStyles = {
  Ready: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Critical: "bg-red-100 text-red-700",
};

const categories = [
  "Hematology",
  "Biochemistry",
  "Pathology",
  "Microbiology",
];

const emptyUploadForm = {
  patientId: "",
  testName: "",
  category: "",
  sampleType: "",
  priority: "Routine",
  date: "",
  doctor: "",
  notes: "",
};

export default function LabReportsPage() {
  const { data, loading, error, reload } = useApiData(() =>
    Promise.all([
      labReportsApi.list({ size: 100 }),
      patientsApi.list({ size: 100 }),
    ])
  );

  const reports = useMemo(() => data?.[0]?.content ?? [], [data]);
  const patients = useMemo(() => data?.[1]?.content ?? [], [data]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All");
  const [selectedReport, setSelectedReport] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState(emptyUploadForm);
  const [uploadFile, setUploadFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [downloadError, setDownloadError] = useState("");

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const term = search.toLowerCase();

      const matchesSearch = [
        report.id,
        report.patientName,
        report.patientId,
        report.testName,
        report.doctor,
      ].some((value) => (value || "").toLowerCase().includes(term));

      const matchesStatus =
        status === "All" || report.status === status;

      const matchesCategory =
        category === "All" || report.category === category;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [reports, search, status, category]);

  const handleReset = () => {
    setSearch("");
    setStatus("All");
    setCategory("All");
  };

  const handleUploadChange = (event) => {
    const { name, value } = event.target;

    setUploadForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage(null);
  };

  const handleUploadSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setMessage(null);

    const patient = patients.find(
      (item) => item.id === uploadForm.patientId
    );

    if (!patient) {
      setMessage({
        type: "error",
        text: "Select a valid patient before saving the report.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const report = await labReportsApi.create({
        patientId: patient.id,
        patientName: patient.name,
        testName: uploadForm.testName.trim(),
        category: uploadForm.category || null,
        doctor: uploadForm.doctor.trim() || null,
        date: uploadForm.date || null,
        sampleType: uploadForm.sampleType || null,
        priority: uploadForm.priority || "Routine",
        status: "Pending",
        result: uploadForm.notes.trim() || null,
      });

      if (uploadFile) {
        await labReportsApi.uploadFile(report.id, uploadFile);
      }

      await reload();

      setMessage({
        type: "success",
        text: "Lab report created successfully.",
      });
      setUploadOpen(false);
      setUploadForm(emptyUploadForm);
      setUploadFile(null);
    } catch (submitError) {
      setMessage({
        type: "error",
        text: submitError.message || "Unable to create the lab report.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownload = async (report) => {
    setDownloadError("");

    if (!report.hasAttachment) {
      setDownloadError("No report file is attached to this record.");
      return;
    }

    try {
      const blob = await labReportsApi.downloadFile(report.id);
      saveBlob(blob, report.attachmentName || `${report.id}.pdf`);
    } catch (requestError) {
      setDownloadError(
        requestError.message || "Unable to download the report file."
      );
    }
  };

  const readyCount = reports.filter(
    (report) => report.status === "Ready"
  ).length;
  const pendingCount = reports.filter(
    (report) => report.status === "Pending" || report.status === "Processing"
  ).length;
  const criticalCount = reports.filter(
    (report) => report.status === "Critical"
  ).length;

  const stats = [
    {
      title: "Total Lab Reports",
      value: loading ? "—" : reports.length,
      description: "All laboratory reports",
      icon: FlaskConical,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Ready Reports",
      value: loading ? "—" : readyCount,
      description: "Available for review",
      icon: CheckCircle,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Pending Analysis",
      value: loading ? "—" : pendingCount,
      description: "Awaiting results",
      icon: Clock,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      title: "Critical Results",
      value: loading ? "—" : criticalCount,
      description: "Needs immediate attention",
      icon: TriangleAlert,
      iconBg: "bg-red-50",
      iconColor: "text-red-600",
    },
  ];

  return (
    <HospitalLayout>
      <div className="space-y-6">

        {/* Page Header */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Link
              href="/hospital/dashboard"
              className="hover:text-blue-600"
            >
              Dashboard
            </Link>

            <ArrowRight size={14} />

            <span className="font-medium text-blue-600">
              Lab Reports
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <FlaskConical size={23} />
                </div>

                <h1 className="text-2xl font-bold text-slate-800">
                  Lab Reports
                </h1>
              </div>

              <p className="text-sm text-slate-500">
                View and manage patient laboratory test reports.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Plus size={19} />
              Upload Report
            </button>
          </div>
        </section>

        {message?.type === "success" && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
            {message?.text}
          </div>
        )}

        {message?.type === "error" && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {message.text}
          </div>
        )}

        {(error || downloadError) && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {downloadError || error}
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-slate-800">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-lg p-3 ${stat.iconBg}`}>
                    <Icon size={22} className={stat.iconColor} />
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Section heading */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              All Lab Reports
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Search and review laboratory reports issued by your hospital.
            </p>
          </div>

          {/* Toolbar */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <Search
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by patient, report ID or test..."
                  className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 sm:w-44"
              >
                <option value="All">All Status</option>
                <option value="Ready">Ready</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Critical">Critical</option>
              </select>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 sm:w-48"
              >
                <option value="All">All Categories</option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] text-left">
                <thead className="bg-slate-50">
                  <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-4">Report ID</th>
                    <th className="px-5 py-4">Patient</th>
                    <th className="px-5 py-4">Test Name</th>
                    <th className="px-5 py-4">Category</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={7} className="px-5 py-14 text-center text-sm text-slate-500">
                        Loading lab reports...
                      </td>
                    </tr>
                  ) : filteredReports.length > 0 ? (
                    filteredReports.map((report) => (
                      <tr
                        key={report.id}
                        className="border-b border-slate-100 transition hover:bg-slate-50"
                      >
                        <td className="px-5 py-4">
                          <span className="font-semibold text-blue-600">
                            {report.id}
                          </span>
                          <p className="mt-1 text-xs text-slate-500">
                            {report.priority} priority
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-medium text-slate-800">
                            {report.patientName}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {report.patientId}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {report.testName}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {report.category || "—"}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <CalendarDays size={15} />
                            {report.date || "—"}
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                              statusStyles[report.status] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
                            {report.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedReport(report)}
                              title="View Report"
                              className="text-blue-600 transition hover:text-blue-800"
                            >
                              <Eye size={19} />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDownload(report)}
                              title="Download Report"
                              className="text-slate-500 transition hover:text-green-600"
                            >
                              <Download size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-5 py-14 text-center">
                        <FlaskConical
                          size={38}
                          className="mx-auto mb-3 text-slate-300"
                        />

                        <p className="font-semibold text-slate-700">
                          No lab reports found
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          Try changing your search or filter.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
              Showing {filteredReports.length} lab reports
            </div>
          </div>
        </section>

        {/* Details Modal */}
        {selectedReport && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
            onClick={() => setSelectedReport(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-200 p-5">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    Lab Report Details
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {selectedReport.id} • {selectedReport.category || "General"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedReport(null)}
                  aria-label="Close report details"
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-3 bg-blue-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <FlaskConical size={24} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800">
                      {selectedReport.testName}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {selectedReport.sampleType || "Sample"} •{" "}
                      {selectedReport.priority} priority
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${
                    statusStyles[selectedReport.status] ||
                    "bg-slate-100 text-slate-600"
                  }`}
                >
                  <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
                  {selectedReport.status}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                <InfoItem
                  icon={User}
                  label="Patient"
                  value={`${selectedReport.patientName} (${selectedReport.patientId})`}
                />

                <InfoItem
                  icon={ShieldCheck}
                  label="Referred By"
                  value={selectedReport.doctor}
                />

                <InfoItem
                  icon={CalendarDays}
                  label="Report Date"
                  value={selectedReport.date}
                />

                <InfoItem
                  icon={FlaskConical}
                  label="Category"
                  value={selectedReport.category}
                />
              </div>

              <div className="px-5 pb-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Result Summary
                </p>

                <p className="rounded-lg border border-slate-100 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                  {selectedReport.result || "No result summary recorded."}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-slate-200 p-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setSelectedReport(null)}
                  className="rounded-lg bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={() => handleDownload(selectedReport)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Download size={17} />
                  Download Report
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Upload Modal */}
        {uploadOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
            onClick={() => setUploadOpen(false)}
          >
            <div
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-200 p-5">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    Upload Lab Report
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Add a new laboratory report for a patient.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setUploadOpen(false)}
                  aria-label="Close upload form"
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleUploadSubmit} className="space-y-4 p-5">
                <div>
                  <label
                    htmlFor="upload-patient"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Patient <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="upload-patient"
                    name="patientId"
                    value={uploadForm.patientId}
                    onChange={handleUploadChange}
                    required
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">Select a patient</option>

                    {patients.map((patient) => (
                      <option key={patient.id} value={patient.id}>
                        {patient.name} ({patient.id})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="upload-test"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Test Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="upload-test"
                    name="testName"
                    type="text"
                    value={uploadForm.testName}
                    onChange={handleUploadChange}
                    required
                    placeholder="e.g. Complete Blood Count (CBC)"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="upload-doctor"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Referring Doctor
                  </label>

                  <input
                    id="upload-doctor"
                    name="doctor"
                    type="text"
                    value={uploadForm.doctor}
                    onChange={handleUploadChange}
                    placeholder="e.g. Dr. Amit Sharma"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="upload-category"
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      Category <span className="text-red-500">*</span>
                    </label>

                    <select
                      id="upload-category"
                      name="category"
                      value={uploadForm.category}
                      onChange={handleUploadChange}
                      required
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
                    >
                      <option value="">Select category</option>

                      {categories.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="upload-sample"
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      Sample Type
                    </label>

                    <select
                      id="upload-sample"
                      name="sampleType"
                      value={uploadForm.sampleType}
                      onChange={handleUploadChange}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
                    >
                      <option value="">Select sample</option>
                      <option value="Blood">Blood</option>
                      <option value="Urine">Urine</option>
                      <option value="Sputum">Sputum</option>
                      <option value="Stool">Stool</option>
                      <option value="Swab">Swab</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="upload-priority"
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      Priority
                    </label>

                    <select
                      id="upload-priority"
                      name="priority"
                      value={uploadForm.priority}
                      onChange={handleUploadChange}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
                    >
                      <option value="Routine">Routine</option>
                      <option value="Urgent">Urgent</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="upload-date"
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      Report Date <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="upload-date"
                      name="date"
                      type="date"
                      value={uploadForm.date}
                      onChange={handleUploadChange}
                      required
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="upload-notes"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Notes
                  </label>

                  <textarea
                    id="upload-notes"
                    name="notes"
                    rows={3}
                    value={uploadForm.notes}
                    onChange={handleUploadChange}
                    placeholder="Add any remarks about this report..."
                    className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-center transition hover:border-blue-300 hover:bg-blue-50/50">
                  <Upload size={30} className="mb-2 text-slate-400" />

                  <span className="text-sm font-semibold text-slate-700">
                    {uploadFile ? uploadFile.name : "Upload report file"}
                  </span>

                  <span className="mt-1 text-xs text-slate-500">
                    {uploadFile
                      ? `${(uploadFile.size / (1024 * 1024)).toFixed(2)} MB`
                      : "PDF or image up to 10 MB"}
                  </span>

                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    className="sr-only"
                    onChange={(event) =>
                      setUploadFile(event.target.files?.[0] || null)
                    }
                  />
                </label>

                <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setUploadOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Upload size={17} />
                    {isSubmitting ? "Submitting..." : "Submit Report"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </HospitalLayout>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>

        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );
}
