"use client";

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBg = "bg-blue-100",
  iconColor = "text-blue-700",
  trend,
  trendColor = "text-green-600",
}) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>

          <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#10145f] sm:text-3xl">
            {value}
          </h3>

          {subtitle && (
            <p className="mt-2 text-xs leading-5 text-slate-500">
              {subtitle}
            </p>
          )}
        </div>

        {Icon && (
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
          >
            <Icon size={24} strokeWidth={1.8} />
          </div>
        )}
      </div>

      {trend && (
        <div className={`mt-4 text-xs font-semibold ${trendColor}`}>
          {trend}
        </div>
      )}
    </div>
  );
}