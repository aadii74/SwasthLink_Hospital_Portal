
"use client";

import { useRef } from "react";
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  X,
} from "lucide-react";

export default function HealthRecordFileUpload({
  file,
  setFile,
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      alert("Please upload a PDF, JPG, PNG, or WEBP file.");
      event.target.value = "";
      return;
    }

    const maxSize = 10 * 1024 * 1024;

    if (selectedFile.size > maxSize) {
      alert("File size must be less than 10 MB.");
      event.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const handleRemoveFile = () => {
    setFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
          <UploadCloud size={21} />
        </div>

        <div>
          <h2 className="font-bold text-slate-800">
            Upload Medical Document
          </h2>

          <p className="text-sm text-slate-500">
            Attach the patient&apos;s medical report or document.
          </p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {!file ? (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center transition hover:border-blue-400 hover:bg-blue-50"
        >
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <UploadCloud size={28} />
          </div>

          <p className="font-semibold text-slate-700">
            Click to upload a document
          </p>

          <p className="mt-1 text-sm text-slate-500">
            PDF, JPG, PNG or WEBP
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Maximum file size: 10 MB
          </p>
        </button>
      ) : (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-green-600">
              {file.type === "application/pdf" ? (
                <FileText size={23} />
              ) : (
                <ImageIcon size={23} />
              )}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                {file.name}
              </p>

              <p className="text-xs text-slate-500">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemoveFile}
            className="shrink-0 rounded-lg p-2 text-red-500 transition hover:bg-red-100"
            aria-label="Remove selected file"
          >
            <X size={19} />
          </button>
        </div>
      )}

      <p className="mt-4 text-xs leading-5 text-slate-500">
        Your document is uploaded securely and attached to the medical
        record after saving.
      </p>
    </section>
  );
}
