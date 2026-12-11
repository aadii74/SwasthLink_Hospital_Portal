"use client";

import { useState } from "react";
import HospitalSidebar from "./HospitalSidebar";
import HospitalHeader from "./HospitalHeader";
import MobileSidebar from "./MobileSidebar";
import {
  HospitalAuthProvider,
  useHospitalAuth,
} from "@/context/HospitalAuthContext";

function HospitalShell({ children }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { profile, loading } = useHospitalAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#eef7ff]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#eef7ff] text-[#10145f]">

      {/* Dashboard layout */}
      <div className="flex min-h-screen">

        {/* Desktop sidebar */}
        <div className="hidden shrink-0 lg:block">
          <HospitalSidebar />
        </div>

        {/* Main area */}
        <div className="flex min-w-0 flex-1 flex-col">

          {/* Top header */}
          <HospitalHeader
            onMenuClick={() => setMobileSidebarOpen(true)}
          />

          {/* Page content */}
          <main className="min-w-0 flex-1 p-4 sm:p-5 lg:p-7">
            {children}
          </main>

        </div>
      </div>

      {/* Mobile sidebar */}
      <div className="lg:hidden">
        <MobileSidebar
          isOpen={mobileSidebarOpen}
          onClose={() => setMobileSidebarOpen(false)}
        />
      </div>

    </div>
  );
}

export default function HospitalLayout({ children }) {
  return (
    <HospitalAuthProvider>
      <HospitalShell>{children}</HospitalShell>
    </HospitalAuthProvider>
  );
}
