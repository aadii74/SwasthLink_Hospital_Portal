
"use client";

import { HeartPulse, Droplet, AlertCircle } from "lucide-react";

export default function PatientMedicalInfo({ formData, handleChange }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">

      {/* Section Header */}
      <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-600">
          <HeartPulse size={21} />
        </div>

        <div>
          <h2 className="font-bold text-slate-800">
            Basic Medical Information
          </h2>

          <p className="text-xs text-slate-500">
            Enter basic health-related details.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        {/* Blood Group */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Blood Group
          </label>

          <div className="relative">
            <Droplet
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500"
            />

            <select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>
        </div>

        {/* Known Allergies */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Known Allergies
          </label>

          <input
            type="text"
            name="allergies"
            value={formData.allergies}
            onChange={handleChange}
            placeholder="Enter known allergies or None"
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Existing Conditions */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Existing Medical Conditions
          </label>

          <textarea
            name="medicalConditions"
            value={formData.medicalConditions}
            onChange={handleChange}
            placeholder="Enter existing medical conditions, if any"
            rows={3}
            className="w-full resize-none rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Privacy Notice */}
        <div className="md:col-span-2">
          <div className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
            <AlertCircle
              size={20}
              className="shrink-0 text-amber-600"
            />

            <p className="text-xs leading-5 text-amber-800">
              Medical information is sensitive. Store and access it
              securely. Patient authorization must be obtained before
              sharing protected medical records with another hospital.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
