import {
  Users,
  UserCheck,
  UserPlus,
  Clock,
} from "lucide-react";

function formatCount(value) {
  if (value === null || value === undefined) return "—";
  return Number(value).toLocaleString("en-IN");
}

const colorStyles = {
  blue: "bg-blue-100 text-blue-600",
  green: "bg-green-100 text-green-600",
  purple: "bg-purple-100 text-purple-600",
  orange: "bg-orange-100 text-orange-600",
};

export default function PatientsStats({ stats = {} }) {
  const cards = [
    {
      title: "Total Patients",
      value: formatCount(stats?.total ?? 0),
      description: "All registered patients",
      icon: Users,
      color: "blue",
    },
    {
      title: "Active Patients",
      value: formatCount(stats?.active ?? 0),
      description: "Currently active profiles",
      icon: UserCheck,
      color: "green",
    },
    {
      title: "New Registrations",
      value: formatCount(stats?.newThisMonth ?? 0),
      description: "Registered this month",
      icon: UserPlus,
      color: "purple",
    },
    {
      title: "Pending Verification",
      value: formatCount(stats?.pending ?? 0),
      description: "Awaiting verification",
      icon: Clock,
      color: "orange",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-800">
                  {stat.value}
                </h2>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorStyles[stat.color]}`}
              >
                <Icon size={23} />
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
