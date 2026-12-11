"use client";

import { useEffect, useState } from "react";
import {
  ClipboardList,
  Activity,
  CalendarCheck,
  CheckCircle,
} from "lucide-react";

function formatCount(value) {
  if (value === null || value === undefined) return "—";
  return Number(value).toLocaleString("en-IN");
}

export default function PrescriptionsStats({ prescriptions = [] }) {
  const [today, setToday] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  const stats = [
    {
      title: "Total Prescriptions",
      value: formatCount(prescriptions.length),
      description: "All prescriptions created",
      icon: ClipboardList,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Active Prescriptions",
      value: formatCount(
        prescriptions.filter((item) => item.status === "Active").length
      ),
      description: "Currently active",
      icon: Activity,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Today's Prescriptions",
      value: formatCount(
        prescriptions.filter((item) => item.date === today).length
      ),
      description: "Created today",
      icon: CalendarCheck,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      title: "Completed",
      value: formatCount(
        prescriptions.filter((item) => item.status === "Completed").length
      ),
      description: "Treatment completed",
      icon: CheckCircle,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
  ];

  return (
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
  );
}
