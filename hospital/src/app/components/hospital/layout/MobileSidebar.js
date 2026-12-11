"use client";

import HospitalSidebar from "./HospitalSidebar";

export default function MobileSidebar({
  isOpen,
  onClose,
}) {
  return (
    <HospitalSidebar
      mobileOpen={isOpen}
      onClose={onClose}
    />
  );
}