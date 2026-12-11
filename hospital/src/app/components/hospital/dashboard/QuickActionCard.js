"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function QuickActionCard({
  title,
  description,
  icon: Icon,
  href = "#",
  iconBg = "bg-blue-100",
  iconColor = "text-blue-700",
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
    >
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
      >
        {Icon && <Icon size={23} strokeWidth={1.8} />}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-bold text-[#10145f] transition-colors group-hover:text-blue-700">
          {title}
        </h3>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </div>

      <ArrowUpRight
        size={18}
        className="shrink-0 text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-700"
      />
    </Link>
  );
}