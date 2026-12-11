"use client";

import Link from "next/link";
import { Save, X } from "lucide-react";

export default function PrescriptionFormActions({
  mode = "add",
  isSubmitting = false,
}) {
  const isEdit = mode === "edit";

  return (
    <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 pt-5 sm:flex-row">
      <Link
        href="/hospital/prescriptions"
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
      >
        <X size={17} />
        Cancel
      </Link>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Save size={17} />

        {isSubmitting
          ? isEdit
            ? "Updating..."
            : "Creating..."
          : isEdit
            ? "Update Prescription"
            : "Create Prescription"}
      </button>
    </div>
  );
}
