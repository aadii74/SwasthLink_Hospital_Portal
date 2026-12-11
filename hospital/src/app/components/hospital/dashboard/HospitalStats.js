"use client";

import {
  Users,
  Stethoscope,
  FileHeart,
  ShieldCheck,
} from "lucide-react";

import StatCard from "./StatCard";
import useApiData from "@/lib/hooks/useApiData";
import { permissionRequestsApi, reportsApi } from "@/services/hospitalApi";

function formatCount(value) {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("en-IN").format(value);
}

export default function HospitalStats() {
  const { data, loading } = useApiData(() =>
    Promise.all([
      reportsApi.overview(),
      permissionRequestsApi.list({ status: "PENDING", size: 1 }),
    ])
  );

  const overview = data?.[0];
  const pendingRequests = data?.[1]?.totalElements ?? 0;

  const hospitalStats = [
    {
      title: "Total Patients",
      value: loading ? "—" : formatCount(overview?.totalPatients),
      subtitle: "Registered patients",
      icon: Users,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-700",
      trend: "Live hospital records",
    },
    {
      title: "Total Doctors",
      value: loading ? "—" : formatCount(overview?.activeDoctors),
      subtitle: "Active medical professionals",
      icon: Stethoscope,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-700",
      trend: "Currently registered",
    },
    {
      title: "Health Records",
      value: loading ? "—" : formatCount(overview?.healthRecords),
      subtitle: "Patient medical records",
      icon: FileHeart,
      iconBg: "bg-green-100",
      iconColor: "text-green-700",
      trend: `${formatCount(overview?.prescriptions)} prescriptions`,
    },
    {
      title: "Permission Requests",
      value: loading ? "—" : formatCount(pendingRequests),
      subtitle: "Awaiting hospital action",
      icon: ShieldCheck,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-700",
      trend: pendingRequests > 0 ? "Requires attention" : "All caught up",
      trendColor:
        pendingRequests > 0 ? "text-orange-600" : "text-green-600",
    },
  ];

  return (
    <section>
      <div className="mb-4">
        <h2 className="text-lg font-bold text-[#10145f]">
          Hospital Overview
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Quick summary of your hospital activities
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {hospitalStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>
    </section>
  );
}
