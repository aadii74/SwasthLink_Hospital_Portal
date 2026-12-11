"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import PrescriptionPatientInfo from "./PrescriptionPatientInfo";
import PrescriptionMedicines from "./PrescriptionMedicines";
import PrescriptionClinicalInfo from "./PrescriptionClinicalInfo";
import PrescriptionFormActions from "./PrescriptionFormActions";
import useApiData from "@/lib/hooks/useApiData";
import {
  doctorsApi,
  patientsApi,
  prescriptionsApi,
} from "@/services/hospitalApi";

const emptyMedicine = {
  name: "",
  dosage: "",
  frequency: "",
  duration: "",
  instructions: "",
};

function calculateAge(dateOfBirth) {
  if (!dateOfBirth) return "";

  const birthDate = new Date(dateOfBirth);

  if (Number.isNaN(birthDate.getTime())) return "";

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDelta = today.getMonth() - birthDate.getMonth();

  if (
    monthDelta < 0 ||
    (monthDelta === 0 && today.getDate() < birthDate.getDate())
  ) {
    age -= 1;
  }

  return age >= 0 ? `${age} years` : "";
}

export default function PrescriptionForm({
  mode = "add",
  initialData = null,
  prescriptionId = null,
}) {
  const router = useRouter();

  const { data: options } = useApiData(() =>
    Promise.all([patientsApi.list(), doctorsApi.list()])
  );

  const patients = options?.[0]?.content ?? [];
  const doctors = options?.[1]?.content ?? [];

  const [formData, setFormData] = useState({
    patientId: initialData?.patientId || "",
    doctor: initialData?.doctor || "",
    type: initialData?.type || "",
    date: initialData?.date || "",
    followUpDate: initialData?.followUpDate || "",
    diagnosis: initialData?.diagnosis || "",
    notes: initialData?.notes || "",
  });

  const [medicines, setMedicines] = useState(
    initialData?.medicines?.length
      ? initialData.medicines.map((medicine) => ({ ...medicine }))
      : [{ ...emptyMedicine }]
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrorMessage("");
  };

  const updateMedicine = (index, field, value) => {
    setMedicines((previous) =>
      previous.map((medicine, medicineIndex) =>
        medicineIndex === index
          ? { ...medicine, [field]: value }
          : medicine
      )
    );

    setErrorMessage("");
  };

  const addMedicine = () => {
    setMedicines((previous) => [...previous, { ...emptyMedicine }]);
  };

  const removeMedicine = (index) => {
    setMedicines((previous) =>
      previous.filter((_, medicineIndex) => medicineIndex !== index)
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setErrorMessage("");

    if (
      !formData.patientId ||
      !formData.doctor ||
      !formData.type ||
      !formData.date
    ) {
      setErrorMessage(
        "Patient, doctor, prescription type and date are required."
      );
      return;
    }

    const validMedicines = medicines.filter((medicine) =>
      medicine.name?.trim()
    );

    if (validMedicines.length === 0) {
      setErrorMessage("Add at least one medicine.");
      return;
    }

    const selectedPatient = patients.find(
      (patient) => patient.id === formData.patientId
    );

    const selectedDoctor = doctors.find(
      (doctor) => doctor.name === formData.doctor
    );

    const payload = {
      ...formData,
      patientName:
        selectedPatient?.name || initialData?.patientName || "",
      patientAge:
        calculateAge(selectedPatient?.dateOfBirth) ||
        initialData?.patientAge ||
        "",
      patientGender:
        selectedPatient?.gender || initialData?.patientGender || "",
      department:
        selectedDoctor?.department || initialData?.department || "",
      status: initialData?.status || "Active",
      medicines: validMedicines,
    };

    setIsSubmitting(true);

    try {
      if (mode === "edit" && prescriptionId) {
        await prescriptionsApi.update(prescriptionId, payload);
      } else {
        await prescriptionsApi.create(payload);
      }

      router.push("/hospital/prescriptions");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error.message ||
          "Unable to save the prescription. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PrescriptionPatientInfo
        formData={formData}
        handleChange={handleChange}
        patients={patients}
        doctors={doctors}
      />

      <PrescriptionMedicines
        medicines={medicines}
        updateMedicine={updateMedicine}
        addMedicine={addMedicine}
        removeMedicine={removeMedicine}
      />

      <PrescriptionClinicalInfo
        formData={formData}
        handleChange={handleChange}
      />

      <PrescriptionFormActions
        mode={mode}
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
