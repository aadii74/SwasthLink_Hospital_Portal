"use client";

import {
  Users,
  UserCheck,
  UserX,
  Building2,
} from "lucide-react";

function formatCount(value) {
  if (value === null || value === undefined) return "—";
  return Number(value).toLocaleString("en-IN");
}

export default function DoctorsStats({ stats = {} }) {
  const cards = [
    {
      title: "Total Doctors",
      value: formatCount(stats?.total ?? 0),
      description: "Registered doctors",
      icon: Users,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-700",
    },
    {
      title: "Active Doctors",
      value: formatCount(stats?.active ?? 0),
      description: "Currently active",
      icon: UserCheck,
      iconBg: "bg-green-100",
      iconColor: "text-green-700",
    },
    {
      title: "Inactive Doctors",
      value: formatCount(stats?.inactive ?? 0),
      description: "Currently inactive",
      icon: UserX,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
    {
      title: "Departments",
      value: formatCount(stats?.departments ?? 0),
      description: "Available departments",
      icon: Building2,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h3 className="mt-2 text-3xl font-bold text-[#10145f]">
                  {stat.value}
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}
              >
                <Icon size={23} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
