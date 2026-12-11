"use client";

import Link from "next/link";
import {
  Activity,
  ShieldCheck,
  UsersRound,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Building2,
} from "lucide-react";

export default function HospitalRegistrationCompletePage() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Verified & Secure",
      description: "Your hospital information is protected",
    },
    {
      icon: UsersRound,
      title: "Better Patient Care",
      description: "Connect with patients seamlessly",
    },
    {
      icon: BarChart3,
      title: "A Healthier Tomorrow",
      description: "Together for a stronger India",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#eaf6ff] font-sans text-[#10145f]">
      {/* Hospital Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hospital-bg.png')",
        }}
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#eaf6ff]/95 via-[#eaf6ff]/80 to-[#eaf6ff]/60" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 items-center gap-8 px-5 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 xl:px-20">

        {/* LEFT BRANDING SECTION */}
        <section className="mx-auto w-full max-w-[590px] lg:mx-0">
          {/* Logo */}
          <Link
            href="/auth/login"
            className="mb-8 inline-flex items-center gap-3"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-teal-400 text-white shadow-lg">
              <Activity size={36} />
            </div>

            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">
                <span className="text-blue-600">Swasth</span>
                <span className="text-teal-500">Link</span>
              </h2>

              <p className="text-sm text-[#6877ad]">
                Your Health, Everywhere
              </p>
            </div>
          </Link>

          {/* Main Heading */}
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            Stronger Hospitals for a{" "}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Healthier India
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-lg leading-7 text-[#6978b3]">
            Join SwasthLink and be a part of India&apos;s
            Digital Health Ecosystem.
          </p>

          {/* Features */}
          <div className="mt-7 space-y-5">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-center gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white bg-white/95 text-blue-600 shadow-md">
                  <Icon size={30} strokeWidth={2.4} />
                </div>

                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-[#6877ad]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Tagline */}
          <div className="mt-8 hidden lg:block">
            <p className="font-serif text-2xl italic text-blue-800">
              “Better Care
              <br />
              Brighter Tomorrows”
            </p>

            <div className="ml-20 mt-2 h-1 w-20 -rotate-12 rounded-full bg-teal-400" />
          </div>
        </section>

        {/* RIGHT SUCCESS CARD */}
        <section className="mx-auto w-full max-w-[660px]">
          <div className="rounded-[22px] border border-white/90 bg-white/95 px-6 py-9 shadow-[0_20px_70px_rgba(42,111,180,0.15)] backdrop-blur-xl sm:px-10 sm:py-11 lg:px-12">

            {/* SwasthLink Logo */}
            <div className="mb-8 flex items-center justify-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 text-white">
                <Activity size={35} />
              </div>

              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">
                  <span className="text-blue-600">Swasth</span>
                  <span className="text-teal-500">Link</span>
                </h2>

                <p className="text-sm text-[#6877ad]">
                  Your Health, Everywhere
                </p>
              </div>
            </div>

            {/* Progress Stepper */}
            <div className="relative mx-1 mb-10 mt-6">
              {/* Background connecting line */}
              <div className="absolute left-[16.6667%] right-[16.6667%] top-5 z-0 h-[3px] -translate-y-1/2 bg-emerald-500" />

              <div className="relative z-10 flex justify-between">
                {[
                  { number: 1, label: "Basic Details" },
                  { number: 2, label: "Verification" },
                  { number: 3, label: "Complete" },
                ].map((step) => (
                  <div
                    key={step.number}
                    className="flex w-1/3 flex-col items-center"
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                        step.number <= 2
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-200"
                      }`}
                    >
                      {step.number <= 2 ? (
                        <CheckCircle2 size={23} strokeWidth={2.5} />
                      ) : (
                        <span className="font-bold">{step.number}</span>
                      )}
                    </div>

                    <span
                      className={`mt-2 text-center text-sm ${
                        step.number === 3
                          ? "font-semibold text-blue-600"
                          : "font-medium text-emerald-600"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Success Icon */}
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-emerald-50">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
                <CheckCircle2
                  size={58}
                  strokeWidth={2.2}
                  className="text-emerald-500"
                />
              </div>
            </div>

            {/* Success Message */}
            <div className="mt-7 text-center">
              <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                Registration Complete!
              </h1>

              <p className="mt-4 text-base leading-7 text-[#707cb0]">
                Congratulations! Your hospital registration
                process has been completed successfully.
              </p>

              <p className="mt-3 text-base leading-7 text-[#707cb0]">
                Welcome to{" "}
                <span className="font-bold text-blue-600">
                  SwasthLink
                </span>
                . Together, let&apos;s build a healthier India.
              </p>
            </div>

            {/* Registration Status */}
            <div className="mt-8 rounded-xl border border-emerald-100 bg-emerald-50/80 p-5">
              <div className="flex items-start gap-4">
                <ShieldCheck
                  size={32}
                  className="shrink-0 text-emerald-600"
                />

                <div>
                  <h3 className="font-bold text-emerald-800">
                    Verification Completed
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-emerald-700">
                    Your verification steps are complete.
                    You can now proceed to the hospital login page.
                  </p>
                </div>
              </div>
            </div>

            {/* Login Button */}
            <Link
              href="/auth/login"
              className="mt-8 flex h-[62px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-lg font-bold text-white shadow-lg shadow-blue-200 transition hover:from-blue-700 hover:to-blue-600"
            >
              Go to Login
              <ArrowRight size={25} />
            </Link>

            {/* Security Footer */}
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#6877ad]">
              <ShieldCheck size={18} className="text-[#536d9f]" />
              <span>Your information is secure and encrypted</span>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}