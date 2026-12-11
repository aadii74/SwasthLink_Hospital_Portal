"use client";

import Link from "next/link";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Pencil,
} from "lucide-react";

import StatusBadge from "../common/StatusBadge";
import { useHospitalAuth } from "@/context/HospitalAuthContext";

function displayStatus(status) {
  if (!status) return "Pending";

  const normalized = status.toUpperCase();

  if (normalized === "ACTIVE") return "Approved";
  if (normalized === "PENDING_VERIFICATION") return "Pending";
  if (normalized === "SUSPENDED") return "Rejected";

  return status;
}

export default function HospitalOverview() {
  const { profile } = useHospitalAuth();

  const hospital = {
    name: profile?.hospitalName || profile?.name || "Your Hospital",
    hfrId: profile?.hfrId || "Not assigned",
    address: profile?.address || "Address not added",
    phone: profile?.phone || "Phone not added",
    email: profile?.email || "Email not added",
    status: displayStatus(profile?.status),
  };

  return (
    <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
      {/* Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#10145f]">
            Hospital Overview
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Your hospital information
          </p>
        </div>

        <Link
          href="/hospital/settings"
          aria-label="Edit hospital information"
          className="rounded-lg p-2 text-blue-700 transition-colors hover:bg-blue-50"
        >
          <Pencil size={17} />
        </Link>
      </div>

      {/* Hospital Name */}
      <div className="mt-5 flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-blue-100 text-blue-700">
          {profile?.logoUrl ? (
            <img
              src={profile.logoUrl}
              alt={hospital.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <Building2 size={25} />
          )}
        </div>

        <div className="min-w-0">
          <h3 className="font-bold text-[#10145f]">
            {hospital.name}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            HFR ID: {hospital.hfrId}
          </p>
        </div>
      </div>

      {/* Verification */}
      <div className="mt-4 flex items-center justify-between rounded-xl bg-green-50 p-3">
        <div className="flex items-center gap-2 text-sm font-medium text-green-800">
          <ShieldCheck size={18} />
          Verification Status
        </div>

        <StatusBadge status={hospital.status} />
      </div>

      {/* Hospital Details */}
      <div className="mt-5 space-y-4">
        <div className="flex items-start gap-3">
          <MapPin size={17} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <p className="text-xs text-slate-500">Address</p>
            <p className="mt-1 text-sm text-slate-700">
              {hospital.address}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Phone size={17} className="shrink-0 text-blue-600" />
          <div>
            <p className="text-xs text-slate-500">Contact Number</p>
            <p className="mt-1 text-sm text-slate-700">
              {hospital.phone}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Mail size={17} className="shrink-0 text-blue-600" />
          <div className="min-w-0">
            <p className="text-xs text-slate-500">Email Address</p>
            <p className="mt-1 break-all text-sm text-slate-700">
              {hospital.email}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
