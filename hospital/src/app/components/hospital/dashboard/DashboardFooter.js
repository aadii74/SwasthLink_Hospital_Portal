"use client";

import Link from "next/link";

import {
  ShieldCheck,
  LockKeyhole,
  Headset,
  ArrowUpRight,
} from "lucide-react";

const footerItems = [
  {
    title: "Secure Healthcare Data",
    description:
      "Your hospital data is protected with secure access controls.",
    icon: ShieldCheck,
    iconBg: "bg-green-100",
    iconColor: "text-green-700",
  },
  {
    title: "Patient Privacy",
    description:
      "Patient records are shared only with proper authorization.",
    icon: LockKeyhole,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-700",
  },
  {
    title: "Need Assistance?",
    description:
      "Contact the SwasthLink support team for help.",
    icon: Headset,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-700",
    href: "/hospital/support",
  },
];

export default function DashboardFooter() {
  return (
    <footer className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {footerItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}
              >
                <Icon size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-[#10145f]">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {item.description}
                </p>

                {item.href && (
                  <Link
                    href={item.href}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900"
                  >
                    Contact Support
                    <ArrowUpRight size={13} />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-center justify-between gap-2 border-t border-blue-100 pt-4 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
        <p>© 2026 SwasthLink. All rights reserved.</p>

        <p>Connecting Healthcare, Protecting Lives.</p>
      </div>
    </footer>
  );
}