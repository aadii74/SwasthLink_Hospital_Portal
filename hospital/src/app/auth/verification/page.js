"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Activity,
  ArrowRight,
  Mail,
  ShieldCheck,
  UsersRound,
  BarChart3,
  Check,
  X,
  AlertCircle,
} from "lucide-react";

import {
  resendHospitalOtp,
  verifyHospitalOtp,
} from "@/services/hospitalAuthService";

export default function HospitalVerifyOTPPage() {
  const router = useRouter();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [showResendModal, setShowResendModal] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [identifier, setIdentifier] = useState("");
  const [devOtp, setDevOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const inputRefs = useRef([]);

  useEffect(() => {
    let stored = null;

    try {
      stored = JSON.parse(
        sessionStorage.getItem("swasthlink_verification") || "null"
      );
    } catch {
      stored = null;
    }

    const queryIdentifier = new URLSearchParams(
      window.location.search
    ).get("identifier");

    const resolvedIdentifier =
      queryIdentifier || stored?.identifier || stored?.email || "";

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIdentifier(resolvedIdentifier);
    setDevOtp(stored?.devOtp || "");

    if (!resolvedIdentifier) {
      setErrorMessage(
        "We could not find the account being verified. Please register again or log in."
      );
    }
  }, []);

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  const features = [
    {
      icon: ShieldCheck,
      title: "Verified & Secure",
      description: "Trusted onboarding for healthcare institutions",
    },
    {
      icon: UsersRound,
      title: "Better Patient Care",
      description: "Seamless collaboration and data sharing",
    },
    {
      icon: BarChart3,
      title: "A Healthier Tomorrow",
      description: "Together for a stronger India",
    },
  ];

  // Format countdown as 00:30
  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  }

  // OTP input change
  function handleOTPChange(index, value) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const updated = [...otp];

    updated[index] = digit;
    setOtp(updated);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  // Backspace navigation
  function handleKeyDown(index, event) {
    if (
      event.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  // Paste complete OTP
  function handlePaste(event) {
    event.preventDefault();

    const digits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    const updated = Array(6).fill("");

    digits.split("").forEach((digit, index) => {
      updated[index] = digit;
    });

    setOtp(updated);

    const nextIndex = Math.min(digits.length, 5);
    inputRefs.current[nextIndex]?.focus();
  }

  // Resend OTP
  async function handleResendOTP() {
    if (countdown > 0 || resending) return;

    if (!identifier) {
      setErrorMessage(
        "We could not find the account being verified. Please register again or log in."
      );
      return;
    }

    setResending(true);
    setErrorMessage("");

    try {
      const result = await resendHospitalOtp(identifier);

      setOtp(["", "", "", "", "", ""]);

      if (result?.devOtp) {
        setDevOtp(result.devOtp);
      }

      const stored = JSON.parse(
        sessionStorage.getItem("swasthlink_verification") || "{}"
      );

      sessionStorage.setItem(
        "swasthlink_verification",
        JSON.stringify({
          ...stored,
          identifier,
          email: identifier,
          devOtp: result?.devOtp || stored.devOtp || null,
        })
      );

      setCountdown(30);
      setShowResendModal(true);
    } catch (error) {
      setErrorMessage(
        error.message || "Unable to resend the OTP. Please try again."
      );
    } finally {
      setResending(false);
    }
  }

  // Close success modal
  function closeResendModal() {
    setShowResendModal(false);
    inputRefs.current[0]?.focus();
  }

  function fillDevOtp() {
    if (!devOtp) return;

    setOtp(devOtp.split("").slice(0, 6));
    setErrorMessage("");
    inputRefs.current[5]?.focus();
  }

  // Verify OTP
  async function handleVerify(event) {
    event.preventDefault();

    if (loading) return;

    const code = otp.join("");

    if (!identifier) {
      setErrorMessage(
        "We could not find the account being verified. Please register again or log in."
      );
      return;
    }

    if (code.length !== 6) {
      setErrorMessage("Please enter the complete 6-digit OTP.");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      await verifyHospitalOtp(identifier, code);

      sessionStorage.removeItem("swasthlink_verification");

      router.push("/auth/complete");
    } catch (error) {
      setErrorMessage(
        error.message || "OTP verification failed. Please try again."
      );
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#eaf6ff] font-sans text-[#10145f]">

      {/* ================= BACKGROUND ================= */}

      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hospital-bg.png')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#eaf6ff]/90 via-[#eaf6ff]/75 to-[#eaf6ff]/60" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 items-center gap-8 px-5 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 xl:px-20">

        {/* ================= LEFT BRANDING ================= */}

        <section className="mx-auto w-full max-w-[590px] lg:mx-0">

          <Link
            href="/auth/login"
            className="mb-8 inline-flex items-center gap-3"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-teal-400 text-white shadow-lg">
              <Activity size={36} />
            </div>

            <div>
              <h2 className="text-3xl font-extrabold">
                <span className="text-blue-600">Swasth</span>
                <span className="text-teal-500">Link</span>
              </h2>

              <p className="text-sm text-[#6877ad]">
                Your Health, Everywhere
              </p>
            </div>
          </Link>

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

          <div className="mt-7 space-y-5">
            {features.map(
              ({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-center gap-5"
                >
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
              )
            )}
          </div>

          <div className="mt-8 hidden lg:block">
            <p className="font-serif text-2xl italic text-blue-800">
              “Better Care
              <br />
              Brighter Tomorrows”
            </p>

            <div className="ml-20 mt-2 h-1 w-20 -rotate-12 rounded-full bg-teal-400" />
          </div>
        </section>

        {/* ================= VERIFICATION CARD ================= */}

        <section className="mx-auto w-full max-w-[660px]">
          <div className="rounded-[22px] border border-white/90 bg-white/95 px-6 py-9 shadow-[0_20px_70px_rgba(42,111,180,0.15)] backdrop-blur-xl sm:px-10 sm:py-11 lg:px-12">

            {/* Logo */}

            <div className="mb-8 flex items-center justify-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 text-white">
                <Activity size={35} />
              </div>

              <div>
                <h2 className="text-3xl font-extrabold">
                  <span className="text-blue-600">Swasth</span>
                  <span className="text-teal-500">Link</span>
                </h2>

                <p className="text-sm text-[#6877ad]">
                  Your Health, Everywhere
                </p>
              </div>
            </div>

            {/* ================= STEP PROGRESS ================= */}

            <div className="relative mx-1 mb-8 mt-6">

              {/* Background progress line */}

              <div className="absolute left-[16.6667%] right-[16.6667%] top-5 z-0 h-[3px] -translate-y-1/2 bg-[#dbe5f5]" />

              {/* Completed progress line */}

              <div className="absolute left-[16.6667%] top-5 z-0 h-[3px] w-[33.3333%] -translate-y-1/2 bg-emerald-500" />

              <div className="relative z-10 flex justify-between">
                {[
                  { number: 1, label: "Basic Details" },
                  { number: 2, label: "Verification" },
                  { number: 3, label: "Complete" },
                ].map((step) => {
                  const completed = step.number === 1;
                  const active = step.number === 2;

                  return (
                    <div
                      key={step.number}
                      className="flex w-1/3 flex-col items-center"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                          completed
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : active
                            ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-200"
                            : "border-[#d5e0f2] bg-[#f3f7fc] text-[#6478a7]"
                        }`}
                      >
                        {completed ? (
                          <Check size={21} strokeWidth={3} />
                        ) : (
                          <span className="font-bold">
                            {step.number}
                          </span>
                        )}
                      </div>

                      <span
                        className={`mt-2 text-center text-sm ${
                          active
                            ? "font-semibold text-blue-600"
                            : completed
                            ? "font-medium text-emerald-600"
                            : "text-[#6478a7]"
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ================= EMAIL ICON ================= */}

            <div className="mx-auto flex h-[104px] w-[104px] items-center justify-center rounded-full bg-[#e6f3ff] text-blue-600">
              <Mail size={48} />
            </div>

            {/* ================= HEADING ================= */}

            <div className="mt-5 text-center">
              <h1 className="text-3xl font-extrabold sm:text-4xl">
                Verify Your Account
              </h1>

              <p className="mt-4 leading-7 text-[#707cb0]">
                We have sent a 6-digit OTP to
              </p>

              <p className="break-all text-lg font-bold text-blue-600">
                {identifier || "your registered email"}
              </p>

              <p className="mt-1 text-[#707cb0]">
                Please enter the OTP below to continue.
              </p>
            </div>

            {devOtp && (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-800">
                Development mode: your OTP is{" "}
                <span className="font-bold tracking-[0.25em]">{devOtp}</span>
                {" "}
                <button
                  type="button"
                  onClick={fillDevOtp}
                  className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  Use this OTP
                </button>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* ================= OTP FORM ================= */}

            <form onSubmit={handleVerify}>
              <div className="mt-10 flex justify-center gap-2.5 sm:gap-4">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(element) => {
                      inputRefs.current[index] = element;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={
                      index === 0 ? "one-time-code" : "off"
                    }
                    maxLength={1}
                    value={digit}
                    required
                    aria-label={`OTP digit ${index + 1}`}
                    onChange={(event) =>
                      handleOTPChange(index, event.target.value)
                    }
                    onKeyDown={(event) =>
                      handleKeyDown(index, event)
                    }
                    onPaste={
                      index === 0 ? handlePaste : undefined
                    }
                    className="h-[62px] w-[43px] rounded-xl border-2 border-[#dce5f5] bg-white text-center text-2xl font-semibold outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:h-[74px] sm:w-[65px]"
                  />
                ))}
              </div>

              {/* ================= RESEND OTP ================= */}

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:text-base">
                <span className="text-[#707cb0]">
                  Didn&apos;t receive the OTP?
                </span>

                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={countdown > 0 || resending}
                  className={`font-semibold transition ${
                    countdown > 0 || resending
                      ? "cursor-not-allowed text-blue-400"
                      : "text-blue-600 hover:text-blue-800"
                  }`}
                >
                  {resending
                    ? "Sending..."
                    : countdown > 0
                    ? `Resend OTP (${formatTime(countdown)})`
                    : "Resend OTP"}
                </button>
              </div>

              {/* ================= SECURITY NOTICE ================= */}

              <div className="mt-9 flex items-center gap-5 rounded-xl bg-[#eff7ff] px-5 py-5">
                <ShieldCheck
                  size={38}
                  className="shrink-0 text-[#536d9f]"
                />

                <div>
                  <h3 className="font-bold text-[#173a79]">
                    Keep your account secure
                  </h3>

                  <p className="mt-1 text-sm text-[#6877ad]">
                    Do not share this OTP with anyone.
                  </p>
                </div>
              </div>

              {/* ================= VERIFY BUTTON ================= */}

              <button
                type="submit"
                disabled={
                  loading ||
                  !identifier ||
                  otp.some((digit) => !digit)
                }
                className="mt-8 flex h-[62px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-lg font-bold text-white shadow-lg shadow-blue-200 transition hover:from-blue-700 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Verify OTP"}
                <ArrowRight size={25} />
              </button>
            </form>
          </div>
        </section>
      </div>

      {/* ====================================================== */}
      {/*                 OTP RESENT SUCCESS MODAL              */}
      {/* ====================================================== */}

      {showResendModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 px-5 py-8 backdrop-blur-[3px]"
          onClick={closeResendModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resend-modal-title"
            className="relative w-full max-w-[470px] animate-[modalIn_0.25s_ease-out] rounded-2xl border border-white bg-white px-6 py-9 text-center shadow-2xl sm:px-10 sm:py-10"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close button */}

            <button
              type="button"
              aria-label="Close success message"
              onClick={closeResendModal}
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            >
              <X size={25} />
            </button>

            {/* Green success icon */}

            <div className="mx-auto flex h-[102px] w-[102px] items-center justify-center rounded-full bg-[#dff5e9]">
              <Check
                size={57}
                strokeWidth={3}
                className="text-[#079b65]"
              />
            </div>

            {/* Success heading */}

            <h2
              id="resend-modal-title"
              className="mt-4 text-2xl font-extrabold tracking-tight text-[#10145f] sm:text-[27px]"
            >
              OTP Resent!
            </h2>

            {/* Success description */}

            <p className="mt-4 text-base leading-7 text-[#707cb0]">
              A new 6-digit OTP has been sent to
            </p>

            <p className="break-all text-lg font-bold text-blue-600">
              {identifier || "your registered email"}
            </p>

            {devOtp && (
              <p className="mt-2 text-sm font-semibold text-amber-700">
                Development OTP: <span className="tracking-[0.25em]">{devOtp}</span>
              </p>
            )}

            <p className="mt-3 text-sm leading-6 text-[#707cb0] sm:text-base">
              Please check your inbox (and spam folder).
            </p>

            {/* OK button */}

            <button
              type="button"
              onClick={closeResendModal}
              autoFocus
              className="mt-7 inline-flex h-[58px] min-w-[148px] items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-8 text-lg font-bold text-white shadow-lg shadow-blue-200 transition hover:from-blue-700 hover:to-blue-600 active:scale-[0.98]"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Modal animation */}

      <style jsx global>{`
        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.97);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </main>
  );
}