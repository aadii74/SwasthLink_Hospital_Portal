"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import PatientPersonalInfo from "./PatientPersonalInfo";
import PatientContactInfo from "./PatientContactInfo";
import PatientMedicalInfo from "./PatientMedicalInfo";
import PatientFormActions from "./PatientFormActions";
import { patientsApi } from "@/services/hospitalApi";

function clean(value) {
  const trimmed = (value || "").trim();
  return trimmed === "" ? null : trimmed;
}

export default function PatientForm() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    profilePhoto: null,

    phone: "",
    email: "",
    address: "",
    emergencyContactName: "",
    emergencyContactPhone: "",

    bloodGroup: "",
    allergies: "",
    medicalConditions: "",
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

    if (isSubmitting) return;

    setErrorMessage("");

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();

    if (!fullName) {
      setErrorMessage("Patient name is required.");
      return;
    }

    if (!formData.phone.trim()) {
      setErrorMessage("Phone number is required.");
      return;
    }

    setIsSubmitting(true);

    try {
      await patientsApi.create({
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
        status: "Active",
      });

      router.push("/hospital/patients");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error.message || "Unable to register the patient. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Personal Information */}
      <PatientPersonalInfo
        formData={formData}
        handleChange={handleChange}
      />

      {/* Contact Information */}
      <PatientContactInfo
        formData={formData}
        handleChange={handleChange}
      />

      {/* Medical Information */}
      <PatientMedicalInfo
        formData={formData}
        handleChange={handleChange}
      />

      {/* Form Actions */}
      <PatientFormActions isSubmitting={isSubmitting} />

      {errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {errorMessage}
        </div>
      )}
    </form>
  );
}
