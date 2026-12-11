"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import DoctorPersonalInfo from "./DoctorPersonalInfo";
import DoctorContactInfo from "./DoctorContactInfo";
import DoctorProfessionalInfo from "./DoctorProfessionalInfo";
import EditDoctorActions from "./EditDoctorActions";
import { doctorsApi } from "@/services/hospitalApi";

export default function EditDoctorForm({ doctor }) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    firstName: doctor.firstName || "",
    lastName: doctor.lastName || "",
    dateOfBirth: doctor.dateOfBirth || "",
    gender: doctor.gender || "",
    profilePhoto: null,

    email: doctor.email || "",
    phone: doctor.phone || "",
    address: doctor.address || "",

    specialization: doctor.specialization || "",
    qualification: doctor.qualification || "",
    registrationNumber: doctor.registrationNumber || "",
    experience: doctor.experience ?? "",
    department: doctor.department || "",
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

    if (!fullName || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMessage("Name, email and phone are required.");
      return;
    }

    setIsSubmitting(true);

    try {
      await doctorsApi.update(doctor.id, {
        name: fullName,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        specialization: formData.specialization,
        qualification: formData.qualification,
        department: formData.department,
        experience: Number(formData.experience) || null,
        status: doctor.status || "Active",
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth || null,
        address: formData.address,
        registrationNumber: formData.registrationNumber,
      });

      router.push("/hospital/doctors");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error.message || "Unable to update the doctor. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <DoctorPersonalInfo
        formData={formData}
        handleChange={handleChange}
      />

      <DoctorContactInfo
        formData={formData}
        handleChange={handleChange}
      />

      <DoctorProfessionalInfo
        formData={formData}
        handleChange={handleChange}
      />

      <EditDoctorActions isSubmitting={isSubmitting} />

      {errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {errorMessage}
        </div>
      )}
    </form>
  );
}
