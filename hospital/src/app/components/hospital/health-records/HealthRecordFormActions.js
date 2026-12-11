
"use client";

import Link from "next/link";
import { Save, X, Loader2 } from "lucide-react";

export default function HealthRecordFormActions({
  patientId,
  isSubmitting,
}) {
  return (
    <div className="flex flex-col-reverse justify-end gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row">
      {/* Cancel */}
      <Link
        href={`/hospital/patients/${patientId}/records`}
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
      >
        <X size={17} />
        Cancel
      </Link>

      {/* Save */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={17} className="animate-spin" />
            Saving Record...
          </>
        ) : (
          <>
            <Save size={17} />
            Save Record
          </>
        )}
      </button>
    </div>
  );
}
