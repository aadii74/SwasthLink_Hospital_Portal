"use client";

import { useMemo, useState } from "react";
import PrescriptionsToolbar from "./PrescriptionsToolbar";
import PrescriptionsTable from "./PrescriptionsTable";

export default function PrescriptionsList({
  prescriptions = [],
  loading,
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");

  const filteredPrescriptions = useMemo(() => {
    return prescriptions.filter((prescription) => {
      const term = search.toLowerCase();

      const matchesSearch = [
        prescription.id,
        prescription.patientName,
        prescription.patientId,
        prescription.doctor,
      ].some((value) =>
        String(value || "").toLowerCase().includes(term)
      );

      const matchesStatus =
        status === "All" || prescription.status === status;

      const matchesType =
        type === "All" || prescription.type === type;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [prescriptions, search, status, type]);

  const handleReset = () => {
    setSearch("");
    setStatus("All");
    setType("All");
  };

  return (
    <div className="space-y-4">
      <PrescriptionsToolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        type={type}
        setType={setType}
        onReset={handleReset}
      />

      <PrescriptionsTable
        prescriptions={filteredPrescriptions}
        loading={loading}
      />
    </div>
  );
}
