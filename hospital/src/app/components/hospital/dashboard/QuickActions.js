"use client";

import {
  UserPlus,
  Stethoscope,
  FilePlus2,
  Share2,
  FolderOpen,
  ShieldCheck,
} from "lucide-react";

import QuickActionCard from "./QuickActionCard";

const actions = [
  {
    title: "Add Doctor",
    description: "Register a new doctor",
    icon: UserPlus,
    href: "/hospital/doctors/add",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-700",
  },
  {
    title: "Manage Doctors",
    description: "View or remove doctors",
    icon: Stethoscope,
    href: "/hospital/doctors",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-700",
  },
  {
    title: "Add Prescription",
    description: "Create a patient prescription",
    icon: FilePlus2,
    href: "/hospital/prescriptions/add",
    iconBg: "bg-green-100",
    iconColor: "text-green-700",
  },
  {
    title: "Manage Patients",
    description: "View patient information",
    icon: FolderOpen,
    href: "/hospital/patients",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-700",
  },
  {
    title: "Share Health Records",
    description: "Share records with another hospital",
    icon: Share2,
    href: "/hospital/share-records",
    iconBg: "bg-cyan-100",
    iconColor: "text-cyan-700",
  },
  {
    title: "Permission Requests",
    description: "Review patient access permissions",
    icon: ShieldCheck,
    href: "/hospital/permissions",
    iconBg: "bg-pink-100",
    iconColor: "text-pink-700",
  },
];

export default function QuickActions() {
  return (
    <section>
      <div className="mb-4">
        <h2 className="text-lg font-bold text-[#10145f]">
          Quick Actions
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Quickly access your hospital management tools
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {actions.map((action) => (
          <QuickActionCard key={action.title} {...action} />
        ))}
      </div>
    </section>
  );
}