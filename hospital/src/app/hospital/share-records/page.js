"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle,
  Clock,
  Copy,
  FileText,
  Link2,
  RotateCcw,
  Search,
  Send,
  Share2,
  ShieldCheck,
  X,
} from "lucide-react";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";
import useApiData from "@/lib/hooks/useApiData";
import {
  healthRecordsApi,
  imagingReportsApi,
  labReportsApi,
  patientsApi,
  prescriptionsApi,
  sharesApi,
} from "@/services/hospitalApi";

const statusStyles = {
  Active: "bg-green-100 text-green-700",
  Expired: "bg-slate-100 text-slate-600",
  Revoked: "bg-red-100 text-red-700",
};

const permissionStyles = {
  "View Only": "bg-blue-50 text-blue-700",
  Download: "bg-purple-50 text-purple-700",
  "Full Access": "bg-orange-50 text-orange-700",
};

const emptyForm = {
  patientId: "",
  recordName: "",
  sharedWith: "",
  permission: "View Only",
  expiresOn: "",
  consent: false,
};

function isWithinNextDays(dateString, days, reference) {
  if (!dateString || !reference) return false;

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return false;

  const limit = new Date(reference);
  limit.setDate(limit.getDate() + days);

  return date >= reference && date <= limit;
}

export default function ShareRecordsPage() {
  const { data, loading, error, setData } = useApiData(() =>
    Promise.all([
      sharesApi.list({ size: 100 }),
      patientsApi.list({ size: 100 }),
      healthRecordsApi.list({ size: 100 }),
      labReportsApi.list({ size: 100 }),
      imagingReportsApi.list({ size: 100 }),
      prescriptionsApi.list({ size: 100 }),
    ])
  );

  const shares = useMemo(() => data?.[0]?.content ?? [], [data]);
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState("");
  const [formError, setFormError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [actionError, setActionError] = useState("");
  const [processingId, setProcessingId] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [now, setNow] = useState(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
  }, []);

  const patients = useMemo(() => data?.[1]?.content ?? [], [data]);
  const healthRecords = useMemo(() => data?.[2]?.content ?? [], [data]);
  const labReports = useMemo(() => data?.[3]?.content ?? [], [data]);
  const imagingReports = useMemo(() => data?.[4]?.content ?? [], [data]);
  const prescriptions = useMemo(() => data?.[5]?.content ?? [], [data]);

  const allRecords = useMemo(
    () => [
      ...healthRecords.map((record) => ({
        key: `health:${record.id}`,
        name: record.title || record.type || `Health Record ${record.id}`,
        type: "Health Record",
        patientId: record.patientId,
      })),
      ...labReports.map((report) => ({
        key: `lab:${report.id}`,
        name: report.testName || `Lab Report ${report.id}`,
        type: "Lab Report",
        patientId: report.patientId,
      })),
      ...imagingReports.map((report) => ({
        key: `imaging:${report.id}`,
        name: report.scanName || `Imaging Report ${report.id}`,
        type: "Imaging Report",
        patientId: report.patientId,
      })),
      ...prescriptions.map((prescription) => ({
        key: `prescription:${prescription.id}`,
        name: `Prescription ${prescription.id}`,
        type: "Prescription",
        patientId: prescription.patientId,
      })),
    ],
    [healthRecords, labReports, imagingReports, prescriptions]
  );

  const availableRecords = formData.patientId
    ? allRecords.filter((record) => record.patientId === formData.patientId)
    : allRecords;

  const filteredShares = useMemo(() => {
    return shares.filter((share) => {
      const term = search.toLowerCase();

      const matchesSearch = [
        share.id,
        share.recordName,
        share.patientName,
        share.patientId,
        share.sharedWith,
      ].some((value) => (value || "").toLowerCase().includes(term));

      const matchesStatus =
        status === "All" || share.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [shares, search, status]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "patientId" ? { recordName: "" } : {}),
    }));

    setSubmitted("");
    setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setSubmitted("");
    setFormError("");

    if (!formData.consent) {
      setFormError("Please confirm patient consent before sharing the record.");
      return;
    }

    const patient = patients.find(
      (item) => item.id === formData.patientId
    );

    const record = availableRecords.find(
      (item) => item.key === formData.recordName
    );

    if (!patient || !record) {
      setFormError("Select a valid patient and record before sharing.");
      return;
    }

    setIsSubmitting(true);

    try {
      const created = await sharesApi.create({
        recordName: record.name,
        recordType: record.type,
        patientId: patient.id,
        patientName: patient.name,
        sharedWith: formData.sharedWith.trim(),
        permission: formData.permission,
        expiresOn: formData.expiresOn || null,
      });

      setData((previous) => {
        if (!previous) return previous;

        const [sharePage, ...rest] = previous;

        return [
          {
            ...sharePage,
            content: [created, ...(sharePage?.content ?? [])],
          },
          ...rest,
        ];
      });

      setFormData(emptyForm);
      setSubmitted(
        `Record shared successfully with ${created.sharedWith}.`
      );
    } catch (submitError) {
      setFormError(
        submitError.message || "Unable to share the record. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyLink = async (share) => {
    setActionMessage("");
    setActionError("");

    if (!share.accessToken) {
      setActionError("No access link is available for this share.");
      return;
    }

    const link = `${window.location.origin}/shared-record/${share.accessToken}`;

    try {
      await navigator.clipboard.writeText(link);
      setActionMessage(`Access link copied for ${share.id}.`);
    } catch {
      setActionError("Unable to copy the access link to the clipboard.");
    }
  };

  const handleRevoke = async (share) => {
    if (processingId) return;

    setProcessingId(share.id);
    setActionMessage("");
    setActionError("");

    try {
      const updated = await sharesApi.revoke(share.id);

      setData((previous) => {
        if (!previous) return previous;

        const [sharePage, ...rest] = previous;

        return [
          {
            ...sharePage,
            content: (sharePage?.content ?? []).map((item) =>
              item.id === share.id ? { ...item, ...updated } : item
            ),
          },
          ...rest,
        ];
      });

      setActionMessage(`${share.id} has been revoked.`);
    } catch (revokeError) {
      setActionError(
        revokeError.message || "Unable to revoke the shared record."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleResetFilters = () => {
    setSearch("");
    setStatus("All");
  };

  const sharedThisMonth = now
    ? shares.filter((share) => {
        if (!share.sharedOn) return false;
        const date = new Date(share.sharedOn);
        return (
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
        );
      }).length
    : 0;
  const activeShares = shares.filter(
    (share) => share.status === "Active"
  ).length;
  const expiringSoon = now
    ? shares.filter(
        (share) =>
          share.status === "Active" &&
          isWithinNextDays(share.expiresOn, 7, now)
      ).length
    : 0;

  const stats = [
    {
      title: "Shared This Month",
      value: loading || !now ? "—" : sharedThisMonth,
      description: "Records shared securely",
      icon: Share2,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Active Shares",
      value: loading ? "—" : activeShares,
      description: "Currently accessible",
      icon: Link2,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Expiring Soon",
      value: loading || !now ? "—" : expiringSoon,
      description: "Within the next 7 days",
      icon: Clock,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      title: "Total Shared",
      value: loading ? "—" : shares.length,
      description: "All time record shares",
      icon: CheckCircle,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
  ];

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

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
              Share Records
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Share2 size={23} />
                </div>

                <h1 className="text-2xl font-bold text-slate-800">
                  Share Records
                </h1>
              </div>

              <p className="text-sm text-slate-500">
                Securely share patient records with other hospitals and clinics.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
              <ShieldCheck size={18} />
              Encrypted Sharing
            </div>
          </div>
        </section>

        {actionMessage && (
          <div className="flex items-start justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
            <span>{actionMessage}</span>

            <button
              type="button"
              onClick={() => setActionMessage("")}
              aria-label="Dismiss message"
              className="text-green-700 hover:text-green-900"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {actionError && (
          <div className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            <span>{actionError}</span>

            <button
              type="button"
              onClick={() => setActionError("")}
              aria-label="Dismiss message"
              className="text-red-700 hover:text-red-900"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            Unable to load shared records: {error}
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

        {/* Form + Guidance */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_330px]">

          {/* Share form */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                <Send size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Share a Health Record
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Choose a patient record and the hospital that should receive it.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="share-patient"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Patient <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="share-patient"
                    name="patientId"
                    value={formData.patientId}
                    onChange={handleChange}
                    required
                    className={inputClass}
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
                    htmlFor="share-record"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Record <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="share-record"
                    name="recordName"
                    value={formData.recordName}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="">Select a record</option>

                    {availableRecords.map((record) => (
                      <option key={record.key} value={record.key}>
                        {record.name} ({record.type})
                      </option>
                    ))}
                  </select>

                  {formData.patientId && availableRecords.length === 0 && (
                    <p className="mt-1.5 text-xs text-amber-600">
                      This patient has no records available to share.
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="share-with"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Share With <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="share-with"
                    name="sharedWith"
                    type="text"
                    value={formData.sharedWith}
                    onChange={handleChange}
                    required
                    placeholder="Receiving hospital or clinic name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="share-permission"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Permission Level <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="share-permission"
                    name="permission"
                    value={formData.permission}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="View Only">View Only</option>
                    <option value="Download">Download</option>
                    <option value="Full Access">Full Access</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="share-expiry"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Access Expires On <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="share-expiry"
                    name="expiresOn"
                    type="date"
                    value={formData.expiresOn}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-blue-100 bg-blue-50 p-4">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
                />

                <span className="text-xs leading-5 text-blue-800">
                  I confirm that the patient has consented to sharing this
                  record. Access will be limited to the selected hospital and
                  permission level.
                </span>
              </label>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setFormData(emptyForm);
                    setSubmitted("");
                    setFormError("");
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  <X size={17} />
                  Clear
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={17} />
                  {isSubmitting ? "Sharing..." : "Share Record"}
                </button>
              </div>

              {formError && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                  {formError}
                </div>
              )}

              {submitted && (
                <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
                  <CheckCircle size={18} />
                  {submitted}
                </div>
              )}
            </form>
          </section>

          {/* Guidance */}
          <aside className="space-y-5">
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-800">
                How Sharing Works
              </h2>

              <div className="mt-4 space-y-4">
                <GuidanceItem
                  icon={ShieldCheck}
                  title="Patient consent first"
                  description="Records can only be shared after patient authorization."
                />

                <GuidanceItem
                  icon={Clock}
                  title="Time-limited access"
                  description="Every share automatically expires on the selected date."
                />

                <GuidanceItem
                  icon={Link2}
                  title="Secure link delivery"
                  description="The receiving hospital gets an encrypted access link."
                />
              </div>
            </section>

            <section className="rounded-xl border border-orange-100 bg-orange-50 p-5">
              <h2 className="text-sm font-bold text-orange-800">
                Sharing Guidelines
              </h2>

              <p className="mt-2 text-xs leading-5 text-orange-800">
                Share only the minimum records required for treatment. Avoid
                full access unless the receiving hospital explicitly needs it.
              </p>
            </section>
          </aside>
        </div>

        {/* Shared records */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Shared Records
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Track records shared by your hospital and their current status.
            </p>
          </div>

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
                  placeholder="Search by record, patient or hospital..."
                  className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 sm:w-44"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Expired">Expired</option>
                <option value="Revoked">Revoked</option>
              </select>

              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1060px] text-left">
                <thead className="bg-slate-50">
                  <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-4">Share ID</th>
                    <th className="px-5 py-4">Record</th>
                    <th className="px-5 py-4">Patient</th>
                    <th className="px-5 py-4">Shared With</th>
                    <th className="px-5 py-4">Permission</th>
                    <th className="px-5 py-4">Shared On</th>
                    <th className="px-5 py-4">Expires</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={9} className="px-5 py-14 text-center text-sm text-slate-500">
                        Loading shared records...
                      </td>
                    </tr>
                  ) : filteredShares.length > 0 ? (
                    filteredShares.map((share) => (
                      <tr
                        key={share.id}
                        className="border-b border-slate-100 transition hover:bg-slate-50"
                      >
                        <td className="px-5 py-4">
                          <span className="font-semibold text-blue-600">
                            {share.id}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <FileText
                              size={16}
                              className="shrink-0 text-slate-400"
                            />

                            <div>
                              <p className="font-medium text-slate-800">
                                {share.recordName}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {share.recordType}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-medium text-slate-800">
                            {share.patientName}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {share.patientId}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {share.sharedWith}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                              permissionStyles[share.permission] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {share.permission}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <CalendarDays size={15} />
                            {share.sharedOn || "—"}
                          </div>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {share.expiresOn || "—"}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                              statusStyles[share.status] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
                            {share.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleCopyLink(share)}
                              title="Copy access link"
                              className="text-blue-600 transition hover:text-blue-800"
                            >
                              <Copy size={18} />
                            </button>

                            {share.status === "Active" && (
                              <button
                                type="button"
                                disabled={processingId === share.id}
                                onClick={() => handleRevoke(share)}
                                title="Revoke share"
                                className="text-red-500 transition hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <X size={18} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="px-5 py-14 text-center">
                        <Share2
                          size={38}
                          className="mx-auto mb-3 text-slate-300"
                        />

                        <p className="font-semibold text-slate-700">
                          No shared records found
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
              Showing {filteredShares.length} shared records
            </div>
          </div>
        </section>
      </div>
    </HospitalLayout>
  );
}

function GuidanceItem({ icon: Icon, title, description }) {
  return (
    <div className="flex gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        <Icon size={19} />
      </div>

      <div>
        <p className="text-sm font-semibold text-slate-800">
          {title}
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}
