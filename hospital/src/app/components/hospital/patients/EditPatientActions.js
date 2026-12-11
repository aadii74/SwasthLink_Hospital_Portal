
"use client";

import Link from "next/link";
import { ArrowLeft, Save, Loader2 } from "lucide-react";

export default function EditPatientActions({ isSubmitting = false }) {
  return (
    <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row">

      {/* Cancel Button */}
      <Link
        href="/hospital/patients"
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
      >
        <ArrowLeft size={17} />
        Cancel
      </Link>

      {/* Save Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={17} className="animate-spin" />
            Saving Changes...
          </>
        ) : (
          <>
            <Save size={17} />
            Save Changes
          </>
        )}
      </button>

    </div>
  );
}
