
import {
  HeartPulse,
  Droplets,
  AlertTriangle,
  Activity,
  ShieldCheck,
} from "lucide-react";

export default function EditPatientMedicalInfo({ formData, handleChange }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      {/* Section Heading */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <HeartPulse size={22} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Medical Information
          </h2>

          <p className="text-sm text-slate-500">
            Update patient&apos;s basic medical details
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        {/* Blood Group */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Droplets size={16} className="text-red-500" />
            Blood Group
          </label>

          <select
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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

        {/* Allergies */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <AlertTriangle size={16} className="text-amber-500" />
            Allergies
          </label>

          <input
            type="text"
            name="allergies"
            value={formData.allergies}
            onChange={handleChange}
            placeholder="Enter known allergies"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Medical Conditions */}
        <div className="md:col-span-2">
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Activity size={16} className="text-blue-500" />
            Existing Medical Conditions
          </label>

          <textarea
            name="medicalConditions"
            value={formData.medicalConditions}
            onChange={handleChange}
            placeholder="Enter existing medical conditions"
            rows={4}
            className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

      </div>

      {/* Privacy Notice */}
      <div className="mt-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-amber-600" />

        <div>
          <h3 className="text-sm font-semibold text-amber-800">
            Medical Information Privacy
          </h3>

          <p className="mt-1 text-xs leading-5 text-amber-700">
            Medical information is sensitive. Changes must be authorized
            and recorded. Sharing records with another hospital requires
            valid patient consent.
          </p>
        </div>
      </div>

    </section>
  );
}
