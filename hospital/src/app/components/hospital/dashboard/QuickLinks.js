"use client";

import Link from "next/link";

import {
  ArrowUpRight,
  Users,
  Stethoscope,
  FileHeart,
  Share2,
  ShieldCheck,
  Settings,
} from "lucide-react";

const links = [
  {
    title: "Patient Management",
    href: "/hospital/patients",
    icon: Users,
  },
  {
    title: "Doctor Management",
    href: "/hospital/doctors",
    icon: Stethoscope,
  },
  {
    title: "Health Records",
    href: "/hospital/health-records",
    icon: FileHeart,
  },
  {
    title: "Share Records",
    href: "/hospital/share-records",
    icon: Share2,
  },
  {
    title: "Permission Requests",
    href: "/hospital/permissions",
    icon: ShieldCheck,
  },
  {
    title: "Hospital Settings",
    href: "/hospital/settings",
    icon: Settings,
  },
];

export default function QuickLinks() {
  return (
    <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-[#10145f]">
          Quick Links
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Navigate to important sections
        </p>
      </div>

      <div className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <Link
              key={link.title}
              href={link.href}
              className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-3 transition-all hover:border-blue-100 hover:bg-blue-50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                  <Icon size={18} />
                </div>

                <span className="text-sm font-medium text-slate-700 group-hover:text-blue-700">
                  {link.title}
                </span>
              </div>

              <ArrowUpRight
                size={16}
                className="text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-700"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}