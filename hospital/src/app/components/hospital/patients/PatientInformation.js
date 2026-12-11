"use client";

import {
  CalendarDays,
  Droplet,
  Mail,
  MapPin,
  Phone,
  ShieldPlus,
  UserRound,
} from "lucide-react";

export default function PatientInformation({ patient }) {
  const personalDetails = [
    {
      label: "Full Name",
      value: patient.name,
      icon: UserRound,
    },
    {
      label: "Date of Birth",
      value: patient.dateOfBirth,
      icon: CalendarDays,
    },
    {
      label: "Gender",
      value: patient.gender,
      icon: UserRound,
    },
    {
      label: "Blood Group",
      value: patient.bloodGroup,
      icon: Droplet,
    },
  ];

  const contactDetails = [
    {
      label: "Phone Number",
      value: patient.phone,
      icon: Phone,
    },
    {
      label: "Email Address",
      value: patient.email,
      icon: Mail,
    },
    {
      label: "Address",
      value: patient.address,
      icon: MapPin,
    },
    {
      label: "Emergency Contact",
      value: `${patient.emergencyContactName} (${patient.emergencyContactPhone})`,
      icon: ShieldPlus,
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <InfoCard
        title="Personal Information"
        description="Basic demographic details of the patient."
        items={personalDetails}
      />

      <InfoCard
        title="Contact Information"
        description="How to reach the patient in case of emergency."
        items={contactDetails}
      />
    </section>
  );
}

function InfoCard({ title, description, items }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-800">
          {title}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  {item.label}
                </p>

                <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                  {item.value || "Not available"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
