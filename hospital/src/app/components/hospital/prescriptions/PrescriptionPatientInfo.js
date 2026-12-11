"use client";

import {
  CalendarDays,
  Stethoscope,
  UserRound,
} from "lucide-react";

const prescriptionTypes = [
  "General",
  "Follow-up",
  "Emergency",
  "Chronic",
];

export default function PrescriptionPatientInfo({
  formData,
  handleChange,
  patients = [],
  doctors = [],
}) {
  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
          <UserRound size={22} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Patient & Doctor
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Select the patient and the consulting doctor for this prescription.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="patientId"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Patient <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <UserRound
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              id="patientId"
              name="patientId"
              value={formData.patientId}
              onChange={handleChange}
              required
              className={`${inputClass} pl-10`}
            >
              <option value="">Select a patient</option>

              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.name} ({patient.id})
                </option>
              ))}
            </select>
          </div>

          {patients.length === 0 && (
            <p className="mt-1.5 text-xs text-amber-600">
              No patients found. Register a patient first.
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="doctor"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Consulting Doctor <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <Stethoscope
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              id="doctor"
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              required
              className={`${inputClass} pl-10`}
            >
              <option value="">Select a doctor</option>

              {doctors.map((doctor) => (
                <option key={doctor.id || doctor.name} value={doctor.name}>
                  {doctor.name}
                  {doctor.department ? ` — ${doctor.department}` : ""}
                </option>
              ))}
            </select>
          </div>

          {doctors.length === 0 && (
            <p className="mt-1.5 text-xs text-amber-600">
              No doctors found. Add a doctor first.
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="type"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Prescription Type <span className="text-red-500">*</span>
          </label>

          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">Select a type</option>

            {prescriptionTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="date"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Prescription Date <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <CalendarDays
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              required
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="followUpDate"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Follow-up Date
          </label>

          <div className="relative">
            <CalendarDays
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="followUpDate"
              name="followUpDate"
              type="date"
              value={formData.followUpDate}
              onChange={handleChange}
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
