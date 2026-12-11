"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import HealthRecordBasicInfo from "./HealthRecordBasicInfo";
import HealthRecordFileUpload from "./HealthRecordFileUpload";
import HealthRecordFormActions from "./HealthRecordFormActions";
import { healthRecordsApi } from "@/services/hospitalApi";

export default function HealthRecordForm({ patient }) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    type: "",
    date: "",
    doctor: "",
    description: "",
  });

  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setErrorMessage("");

    if (!file) {
      setErrorMessage("Please upload a medical document.");
      return;
    }

    setIsSubmitting(true);

    try {
      const record = await healthRecordsApi.create({
        patientId: patient.id,
        patientName: patient.name,
        title: formData.title.trim(),
        type: formData.type,
        date: formData.date || null,
        doctor: formData.doctor.trim(),
        description: formData.description.trim(),
        status: "Available",
      });

      await healthRecordsApi.uploadDocument(record.id, file);

      router.push(`/hospital/patients/${patient.id}/records`);
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error.message || "Unable to save the medical record. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <HealthRecordBasicInfo
        formData={formData}
        handleChange={handleChange}
      />

      <HealthRecordFileUpload
        file={file}
        setFile={setFile}
      />

      <HealthRecordFormActions
        patientId={patient.id}
        isSubmitting={isSubmitting}
      />

      {errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {errorMessage}
        </div>
      )}
    </form>
  );
}
