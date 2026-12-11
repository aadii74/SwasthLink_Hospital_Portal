
"use client";

import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

export default function DoctorFormActions({ isSubmitting = false }) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
      {/* Cancel Button */}
      <Link
        href="/hospital/doctors"
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
      >
        <ArrowLeft size={17} />
        Cancel
      </Link>

      {/* Save Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Save size={17} />
        {isSubmitting ? "Saving..." : "Save Doctor"}
      </button>
    </div>
  );
}
