"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  ChartNoAxesColumn,
  ClipboardList,
  Download,
  FileText,
  Stethoscope,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";
import useApiData from "@/lib/hooks/useApiData";
import { reportsApi } from "@/services/hospitalApi";

function formatCount(value) {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("en-IN").format(value);
}

function escapeCsv(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

export default function ReportsPage() {
  const { data, loading, error } = useApiData(() =>
    Promise.all([
      reportsApi.overview(),
      reportsApi.visits(),
      reportsApi.distribution(),
      reportsApi.departments(),
      reportsApi.diagnoses(),
    ])
  );

  const overview = data?.[0];
  const monthlyVisits = data?.[1] ?? [];
  const recordDistribution = data?.[2] ?? [];
  const departments = data?.[3] ?? [];
  const topDiagnoses = data?.[4] ?? [];

  const totalVisits = monthlyVisits.reduce(
    (sum, item) => sum + (item.value || 0),
    0
  );
  const maxVisits = Math.max(
    ...monthlyVisits.map((item) => item.value),
    1
  );

  const stats = [
    {
      title: "Total Patients",
      value: loading ? "—" : formatCount(overview?.totalPatients),
      description: "Registered patients",
      trend: `${formatCount(overview?.labReports)} lab reports`,
      icon: Users,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Active Doctors",
      value: loading ? "—" : formatCount(overview?.activeDoctors),
      description: "Across all departments",
      trend: "Currently registered",
      icon: Stethoscope,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      title: "Prescriptions",
      value: loading ? "—" : formatCount(overview?.prescriptions),
      description: "Issued in total",
      trend: `${formatCount(overview?.imagingReports)} imaging reports`,
      icon: ClipboardList,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Health Records",
      value: loading ? "—" : formatCount(overview?.healthRecords),
      description: "Patient medical records",
      trend: "Live hospital records",
      icon: FileText,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
  ];

  const handleExport = () => {
    if (loading || !data) return;

    const rows = [
      ["SwasthLink Hospital Report"],
      [],
      ["Metric", "Value"],
      ["Total Patients", overview?.totalPatients ?? 0],
      ["Active Doctors", overview?.activeDoctors ?? 0],
      ["Prescriptions", overview?.prescriptions ?? 0],
      ["Health Records", overview?.healthRecords ?? 0],
      ["Lab Reports", overview?.labReports ?? 0],
      ["Imaging Reports", overview?.imagingReports ?? 0],
      [],
      ["Month", "Patient Visits"],
      ...monthlyVisits.map((item) => [item.month, item.value]),
      [],
      ["Department", "Doctors", "Patients", "Prescriptions", "Trend"],
      ...departments.map((department) => [
        department.name,
        department.doctors,
        department.patients,
        department.prescriptions,
        department.trend,
      ]),
      [],
      ["Top Diagnosis", "Count"],
      ...topDiagnoses.map((diagnosis) => [
        diagnosis.name,
        diagnosis.count,
      ]),
    ];

    const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `swasthlink-report-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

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
              Reports
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <ChartNoAxesColumn size={23} />
                </div>

                <h1 className="text-2xl font-bold text-slate-800">
                  Reports & Analytics
                </h1>
              </div>

              <p className="text-sm text-slate-500">
                Track hospital activity, prescriptions and patient trends.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600">
                <CalendarDays size={17} />
                Last 6 Months
              </div>

              <button
                type="button"
                onClick={handleExport}
                disabled={loading || !data}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Download size={18} />
                Export Report
              </button>
            </div>
          </div>
        </section>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            Unable to load analytics: {error}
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

                <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-blue-600">
                  <TrendingUp size={14} />
                  {stat.trend}
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">

          {/* Monthly visits */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Monthly Patient Visits
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Total outpatient visits over the last six months.
                </p>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <Activity size={14} />
                {formatCount(totalVisits)} Visits
              </span>
            </div>

            {monthlyVisits.length === 0 ? (
              <div className="flex h-52 items-center justify-center text-sm text-slate-500">
                {loading ? "Loading visits..." : "No visit data available yet."}
              </div>
            ) : (
              <div className="flex h-52 items-end gap-3 sm:gap-6">
                {monthlyVisits.map((item) => (
                  <div
                    key={item.month}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <span className="text-xs font-semibold text-slate-600">
                      {item.value}
                    </span>

                    <div className="flex h-40 w-full items-end">
                      <div
                        title={`${item.month}: ${item.value} visits`}
                        style={{
                          height: `${Math.round(
                            (item.value / maxVisits) * 100
                          )}%`,
                        }}
                        className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-blue-400 transition hover:from-blue-700 hover:to-blue-500"
                      />
                    </div>

                    <span className="text-xs font-medium text-slate-500">
                      {item.month}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Record distribution */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-800">
                Record Distribution
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Share of total records created this month.
              </p>
            </div>

            {recordDistribution.length === 0 ? (
              <div className="flex h-40 items-center justify-center text-sm text-slate-500">
                {loading
                  ? "Loading distribution..."
                  : "No record distribution available yet."}
              </div>
            ) : (
              <div className="space-y-5">
                {recordDistribution.map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-700">
                        {item.label}
                      </span>

                      <span className="font-semibold text-slate-600">
                        {item.value}%
                      </span>
                    </div>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${item.color || "bg-blue-500"}`}
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50 p-4">
              <p className="text-xs leading-5 text-blue-800">
                Distribution is calculated from records created this month.
              </p>
            </div>
          </section>
        </div>

        {/* Department + Diagnoses */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">

          {/* Department table */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5">
              <h2 className="text-lg font-bold text-slate-800">
                Department Activity
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Patient volume and prescriptions by department.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left">
                <thead className="bg-slate-50">
                  <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-4">Department</th>
                    <th className="px-5 py-4">Doctors</th>
                    <th className="px-5 py-4">Patients</th>
                    <th className="px-5 py-4">Prescriptions</th>
                    <th className="px-5 py-4">Trend</th>
                  </tr>
                </thead>

                <tbody>
                  {departments.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-10 text-center text-sm text-slate-500"
                      >
                        {loading
                          ? "Loading department activity..."
                          : "No department activity recorded yet."}
                      </td>
                    </tr>
                  ) : (
                    departments.map((department) => (
                      <tr
                        key={department.name}
                        className="border-b border-slate-100 transition hover:bg-slate-50"
                      >
                        <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                          {department.name}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {department.doctors}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {department.patients}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {department.prescriptions}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                              department.positive
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {department.positive ? (
                              <TrendingUp size={14} />
                            ) : (
                              <TrendingDown size={14} />
                            )}

                            {department.trend}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Top diagnoses */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                Top Diagnoses
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Most frequently recorded conditions this month.
              </p>
            </div>

            {topDiagnoses.length === 0 ? (
              <div className="flex h-40 items-center justify-center text-sm text-slate-500">
                {loading
                  ? "Loading diagnoses..."
                  : "No diagnosis data available yet."}
              </div>
            ) : (
              <div className="space-y-4">
                {topDiagnoses.map((diagnosis, index) => (
                  <div key={diagnosis.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                          {index + 1}
                        </span>

                        <span className="font-medium text-slate-700">
                          {diagnosis.name}
                        </span>
                      </div>

                      <span className="font-semibold text-slate-600">
                        {diagnosis.count}
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        style={{ width: `${diagnosis.width}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-teal-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <ChartNoAxesColumn
                size={19}
                className="shrink-0 text-slate-500"
              />

              <p className="text-xs leading-5 text-slate-500">
                Analytics are generated from live hospital records and refresh
                as new activity is recorded.
              </p>
            </div>
          </section>
        </div>
      </div>
    </HospitalLayout>
  );
}
