"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  HeartPulse,
  Sparkles,
} from "lucide-react";

import { useHospitalAuth } from "@/context/HospitalAuthContext";

export default function WelcomeSection() {
  const { profile } = useHospitalAuth();
  const hospitalName =
    profile?.hospitalName || profile?.name || "Your Hospital";

  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    function updateDateTime() {
      const now = new Date();

      setCurrentDate(
        now.toLocaleDateString("en-IN", {
          weekday: "long",
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      );

      setCurrentTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    }

    updateDateTime();

    const interval = setInterval(updateDateTime, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">

      {/* Decorative background */}
      <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="absolute -bottom-20 right-1/3 h-48 w-48 rounded-full bg-teal-100/50 blur-3xl" />

      <div className="relative flex flex-col justify-between gap-6 p-5 sm:p-7 lg:flex-row lg:items-center lg:p-8">

        {/* Welcome message */}
        <div className="min-w-0">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            <Sparkles size={15} />
            Hospital Management Dashboard
          </div>

          <p className="text-lg font-medium text-slate-500 sm:text-xl">
            Welcome back,
          </p>

          <h1 className="mt-1 text-3xl font-extrabold leading-tight tracking-tight text-[#10145f] sm:text-4xl lg:text-[42px]">
            {hospitalName}
            <span className="text-blue-600">.</span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Manage your doctors, patients and medical records
            efficiently from one centralized workspace.
          </p>

          {/* Date and time */}
          <div className="mt-5 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-[#f4f9ff] px-3 py-2 text-sm text-slate-600">
              <CalendarDays
                size={17}
                className="text-blue-600"
              />

              <span>
                {currentDate || "Loading date..."}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-[#f4f9ff] px-3 py-2 text-sm text-slate-600">
              <Clock
                size={17}
                className="text-blue-600"
              />

              <span>
                {currentTime || "--:--"}
              </span>
            </div>
          </div>
        </div>

        {/* Right tagline card */}
        <div className="relative flex min-h-[150px] shrink-0 items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b4382] via-blue-700 to-teal-600 p-6 text-white sm:min-w-[280px] lg:w-[300px]">

          {/* Decorative circles */}
          <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full border border-white/15" />

          <div className="absolute -bottom-12 right-12 h-32 w-32 rounded-full border border-white/15" />

          <div className="relative">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10">
              <HeartPulse size={27} />
            </div>

            <h2 className="text-xl font-bold leading-7">
              Better Care,
              <br />
              Brighter Tomorrows.
            </h2>

            <p className="mt-2 text-xs leading-5 text-blue-100">
              Connecting healthcare for a healthier India.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-sky-400 to-teal-400" />
    </section>
  );
}