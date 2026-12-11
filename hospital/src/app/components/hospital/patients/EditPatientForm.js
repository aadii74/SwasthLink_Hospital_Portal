"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import EditPatientPersonalInfo from "./EditPatientPersonalInfo";
import EditPatientContactInfo from "./EditPatientContactInfo";
import EditPatientMedicalInfo from "./EditPatientMedicalInfo";
import EditPatientActions from "./EditPatientActions";
import { patientsApi } from "@/services/hospitalApi";

function clean(value) {
  const trimmed = (value || "").trim();
  return trimmed === "" ? null : trimmed;
}

export default function EditPatientForm({ patient }) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    firstName: patient?.firstName || patient?.name?.split(" ")[0] || "",
    lastName:
      patient?.lastName ||
      patient?.name?.split(" ").slice(1).join(" ") ||
      "",
    dateOfBirth: patient?.dateOfBirth || "",
    gender: patient?.gender || "",
    profilePhoto: null,

    phone: patient?.phone || "",
    email: patient?.email || "",
    address: patient?.address || "",
    emergencyContactName: patient?.emergencyContactName || "",
    emergencyContactPhone: patient?.emergencyContactPhone || "",

    bloodGroup: patient?.bloodGroup || "",
    allergies: patient?.allergies || "",
    medicalConditions: patient?.medicalConditions || "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));

    setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting || !patient?.id) return;

    setErrorMessage("");

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();

    if (!fullName) {
      setErrorMessage("Patient name is required.");
      return;
    }

    setIsSubmitting(true);

    try {
      await patientsApi.update(patient.id, {
        name: fullName,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        phone: clean(formData.phone),
        email: clean(formData.email),
        gender: clean(formData.gender),
        bloodGroup: clean(formData.bloodGroup),
        dateOfBirth: formData.dateOfBirth || null,
        address: clean(formData.address),
        emergencyContactName: clean(formData.emergencyContactName),
        emergencyContactPhone: clean(formData.emergencyContactPhone),
        allergies: clean(formData.allergies),
        medicalConditions: clean(formData.medicalConditions),
        registrationDate: patient.registrationDate || null,
        status: patient.status || "Active",
      });

      router.push("/hospital/patients");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error.message || "Unable to update the patient. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Personal Information */}
      <EditPatientPersonalInfo
        formData={formData}
        handleChange={handleChange}
      />

      {/* Contact Information */}
      <EditPatientContactInfo
        formData={formData}
        handleChange={handleChange}
      />

      {/* Medical Information */}
      <EditPatientMedicalInfo
        formData={formData}
        handleChange={handleChange}
      />

      {/* Form Actions */}
      <EditPatientActions isSubmitting={isSubmitting} />

      {errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {errorMessage}
        </div>
      )}
    </form>
  );
}
