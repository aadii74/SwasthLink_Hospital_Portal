"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle,
  Clock,
  FileText,
  RotateCcw,
  Search,
  ShieldCheck,
  ShieldAlert,
  User,
  X,
  XCircle,
} from "lucide-react";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";
import useApiData from "@/lib/hooks/useApiData";
import { permissionRequestsApi } from "@/services/hospitalApi";

const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

export default function PermissionRequestsPage() {
  const { data, loading, error, setData } = useApiData(() =>
    permissionRequestsApi.list({ size: 100 })
  );

  const requests = useMemo(() => data?.content ?? [], [data]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [accessType, setAccessType] = useState("All");
  const [actionMessage, setActionMessage] = useState("");
  const [actionError, setActionError] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const accessTypes = useMemo(
    () =>
      Array.from(
        new Set(requests.map((request) => request.accessType).filter(Boolean))
      ),
    [requests]
  );

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const term = search.toLowerCase();

      const matchesSearch = [
        request.id,
        request.requester,
        request.requesterDoctor,
        request.patientName,
        request.patientId,
      ].some((value) => (value || "").toLowerCase().includes(term));

      const matchesStatus =
        status === "All" || request.status === status;

      const matchesType =
        accessType === "All" || request.accessType === accessType;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [requests, search, status, accessType]);

  const handleReset = () => {
    setSearch("");
    setStatus("All");
    setAccessType("All");
  };

  const handleDecision = async (request, decision) => {
    if (processingId) return;

    setProcessingId(request.id);
    setActionMessage("");
    setActionError("");

    try {
      const updated =
        decision === "Approved"
          ? await permissionRequestsApi.approve(request.id)
          : await permissionRequestsApi.reject(request.id);

      setData((previous) => ({
        ...previous,
        content: (previous?.content ?? []).map((item) =>
          item.id === request.id ? { ...item, ...updated } : item
        ),
      }));

      setActionMessage(
        `${request.id} from ${request.requester} has been ${decision.toLowerCase()}.`
      );
    } catch (requestError) {
      setActionError(
        requestError.message || "Unable to update the permission request."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const approvedCount = requests.filter(
    (request) => request.status === "Approved"
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "Rejected"
  ).length;

  const stats = [
    {
      title: "Pending Requests",
      value: loading ? "—" : pendingCount,
      description: "Awaiting your action",
      icon: Clock,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      title: "Approved",
      value: loading ? "—" : approvedCount,
      description: "Access granted",
      icon: CheckCircle,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Rejected",
      value: loading ? "—" : rejectedCount,
      description: "Access denied",
      icon: XCircle,
      iconBg: "bg-red-50",
      iconColor: "text-red-600",
    },
    {
      title: "Total Requests",
      value: loading ? "—" : requests.length,
      description: "All permission requests",
      icon: ShieldCheck,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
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
              Permission Requests
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <ShieldCheck size={23} />
                </div>

                <h1 className="text-2xl font-bold text-slate-800">
                  Permission Requests
                </h1>
              </div>

              <p className="text-sm text-slate-500">
                Review and respond to requests for patient record access.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-700">
              <Clock size={18} />
              {pendingCount} Pending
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
            Unable to load permission requests: {error}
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

        {/* Requests */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Record Access Requests
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Approve or reject access only after verifying the requester.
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
                  placeholder="Search by hospital, patient or request ID..."
                  className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 sm:w-44"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>

              <select
                value={accessType}
                onChange={(event) => setAccessType(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 sm:w-48"
              >
                <option value="All">All Access Types</option>

                {accessTypes.map((item) => (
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
              <table className="w-full min-w-[1080px] text-left">
                <thead className="bg-slate-50">
                  <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-4">Request ID</th>
                    <th className="px-5 py-4">Requested By</th>
                    <th className="px-5 py-4">Patient</th>
                    <th className="px-5 py-4">Access Type</th>
                    <th className="px-5 py-4">Requested On</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={7} className="px-5 py-14 text-center text-sm text-slate-500">
                        Loading permission requests...
                      </td>
                    </tr>
                  ) : filteredRequests.length > 0 ? (
                    filteredRequests.map((request) => (
                      <tr
                        key={request.id}
                        className="border-b border-slate-100 transition hover:bg-slate-50"
                      >
                        <td className="px-5 py-4">
                          <span className="font-semibold text-blue-600">
                            {request.id}
                          </span>
                          <p className="mt-1 text-xs text-slate-500">
                            {request.records}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <Building2
                              size={16}
                              className="shrink-0 text-slate-400"
                            />

                            <div>
                              <p className="font-medium text-slate-800">
                                {request.requester}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {request.requesterDoctor}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <User
                              size={16}
                              className="shrink-0 text-slate-400"
                            />

                            <div>
                              <p className="font-medium text-slate-800">
                                {request.patientName}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {request.patientId}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            <FileText size={13} />
                            {request.accessType}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <CalendarDays size={15} />
                            {request.requestedOn}
                          </div>

                          <p className="mt-1 text-xs text-slate-500">
                            {request.requestedAt}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                              statusStyles[request.status] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
                            {request.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          {request.status === "Pending" ? (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                disabled={processingId === request.id}
                                onClick={() =>
                                  handleDecision(request, "Approved")
                                }
                                className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                <Check size={14} />
                                Approve
                              </button>

                              <button
                                type="button"
                                disabled={processingId === request.id}
                                onClick={() =>
                                  handleDecision(request, "Rejected")
                                }
                                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                <X size={14} />
                                Reject
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs font-medium text-slate-400">
                              No action required
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-5 py-14 text-center">
                        <ShieldCheck
                          size={38}
                          className="mx-auto mb-3 text-slate-300"
                        />

                        <p className="font-semibold text-slate-700">
                          No requests found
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
              Showing {filteredRequests.length} permission requests
            </div>
          </div>
        </section>

        {/* Privacy notice */}
        <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ShieldAlert
            size={22}
            className="shrink-0 text-blue-600"
          />

          <p className="text-xs leading-5 text-blue-800">
            Every approval and rejection is verified against the patient
            consent policy and recorded in the audit trail.
          </p>
        </div>
      </div>
    </HospitalLayout>
  );
}
