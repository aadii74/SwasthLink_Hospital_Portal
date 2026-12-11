"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ClipboardList,
  ShieldCheck,
  BarChart3,
  HeartPulse,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Send,
  RefreshCw,
  ArrowRight,
  Check,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import {
  requestPasswordReset,
  resetHospitalPassword,
} from "@/services/hospitalAuthService";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [timer, setTimer] = useState(30);
  const [otpSent, setOtpSent] = useState(false);
  const [devOtp, setDevOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const otpRefs = useRef([]);

  // Countdown for resending the OTP
  useEffect(() => {
    if (!otpSent || timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [otpSent, timer]);

  const features = [
    {
      icon: ClipboardList,
      title: "Digitize Operations",
      description: "Manage records, staff and patients efficiently",
    },
    {
      icon: UsersFeatureIcon,
      title: "Trusted & Secure",
      description: "Government compliant and data secure",
    },
    {
      icon: BarChart3,
      title: "Better Patient Care",
      description: "Integrated and seamless healthcare services",
    },
    {
      icon: HeartPulse,
      title: "A Healthier Tomorrow",
      description: "Together for a stronger India",
    },
  ];

  function handleOtpChange(index, value) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const updatedOtp = [...otp];

    updatedOtp[index] = digit;
    setOtp(updatedOtp);

    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  }

  function handleOtpKeyDown(index, event) {
    if (
      event.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      otpRefs.current[index - 1]?.focus();
    }
  }

  function handleOtpPaste(event) {
    event.preventDefault();

    const pastedValue = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedValue) return;

    const updatedOtp = ["", "", "", "", "", ""];

    pastedValue.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);

    otpRefs.current[
      Math.min(pastedValue.length, 5)
    ]?.focus();
  }

  async function handleSendOtp() {
    const trimmedIdentifier = identifier.trim();

    if (!trimmedIdentifier || sending) return;

    setSending(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const result = await requestPasswordReset(trimmedIdentifier);

      setOtpSent(true);
      setTimer(30);
      setOtp(["", "", "", "", "", ""]);
      setDevOtp(result?.devOtp || "");
      otpRefs.current[0]?.focus();
    } catch (error) {
      setErrorMessage(
        error.message || "Unable to send the OTP. Please try again."
      );
    } finally {
      setSending(false);
    }
  }

  async function handleResendOtp() {
    if (timer > 0 || sending) return;

    await handleSendOtp();
  }

  async function handleResetPassword(event) {
    event.preventDefault();

    if (loading) return;

    const code = otp.join("");

    if (!otpSent) {
      setErrorMessage("Please request an OTP first.");
      return;
    }

    if (code.length !== 6) {
      setErrorMessage("Please enter the complete 6-digit OTP.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await resetHospitalPassword(
        identifier.trim(),
        code,
        newPassword
      );

      setSuccessMessage(
        "Password reset successfully. Redirecting to login..."
      );
      setNewPassword("");
      setConfirmPassword("");
      setOtp(["", "", "", "", "", ""]);

      setTimeout(() => {
        router.push("/auth/login");
      }, 1500);
    } catch (error) {
      setErrorMessage(
        error.message || "Unable to reset the password. Please try again."
      );
      setLoading(false);
    }
  }

  const formattedTimer = `00:${String(timer).padStart(2, "0")}`;

  const passwordRules = [
    {
      label: "At least 8 characters",
      valid: newPassword.length >= 8,
    },
    {
      label: "Include a number and a special character",
      valid:
        /\d/.test(newPassword) &&
        /[^A-Za-z0-9]/.test(newPassword),
    },
    {
      label: "Use uppercase and lowercase letters",
      valid:
        /[A-Z]/.test(newPassword) &&
        /[a-z]/.test(newPassword),
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#eaf6ff] font-sans text-[#10145f]">
      {/* Hospital background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hospital-bg.png')",
        }}
      />

      {/* Light blue overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#eaf6ff]/90 via-[#eaf6ff]/75 to-[#eaf6ff]/65" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 items-center gap-8 px-5 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 xl:px-20">

        {/* ================= LEFT SECTION ================= */}
        <section className="mx-auto w-full max-w-[590px] lg:mx-0">

          {/* SwasthLink branding */}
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

          {/* Main heading */}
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
          <div className="mt-7 space-y-4">
            {features.map(({ icon: Icon, title, description }) => (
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

        {/* ================= RIGHT SECTION ================= */}
        <section className="mx-auto w-full max-w-[680px]">
          <div className="rounded-[22px] border border-white/90 bg-white/95 px-5 py-7 shadow-[0_20px_70px_rgba(42,111,180,0.15)] backdrop-blur-xl sm:px-8 sm:py-9 lg:px-10">

            {/* Card logo */}
            <div className="mb-5 flex items-center justify-center gap-3">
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

            {/* Page heading */}
            <div className="text-center">
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Reset Your Password
              </h1>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#707cb0] sm:text-base">
                Enter your details, verify with OTP and set a
                new password. All in one step.
              </p>
            </div>

            {devOtp && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-800">
                Development mode: your OTP is{" "}
                <span className="font-bold tracking-[0.25em]">{devOtp}</span>
                {" "}
                <button
                  type="button"
                  onClick={() => {
                    setOtp(devOtp.split("").slice(0, 6));
                    otpRefs.current[5]?.focus();
                  }}
                  className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  Use this OTP
                </button>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
              >
                <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            <form
              onSubmit={handleResetPassword}
              className="mt-7 space-y-5"
            >
              {/* Email or phone number */}
              <div>
                <label
                  htmlFor="identifier"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email or Phone Number{" "}
                  <span className="text-red-500">*</span>
                </label>

                <div className="flex h-[51px] items-center overflow-hidden rounded-lg border border-[#d5e1f3] bg-white transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                  <div className="flex h-full w-14 shrink-0 items-center justify-center border-r border-[#e6edf8] text-[#42669e]">
                    <Mail size={26} />
                  </div>

                  <input
                    id="identifier"
                    type="text"
                    value={identifier}
                    onChange={(event) =>
                      setIdentifier(event.target.value)
                    }
                    placeholder="Enter your registered email or phone number"
                    required
                    className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#7884b0]"
                  />
                </div>
              </div>

              {/* Send OTP button */}
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={!identifier.trim() || sending}
                className="flex h-[51px] w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 font-semibold text-white shadow-md shadow-blue-100 transition hover:from-blue-700 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? "Sending..." : otpSent ? "Send New OTP" : "Send OTP"}
                <Send size={20} />
              </button>

              {/* OTP section */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Enter OTP <span className="text-red-500">*</span>
                </label>

                <div className="flex flex-wrap items-start gap-3">
                  {/* Six OTP boxes */}
                  <div className="flex min-w-0 flex-1 justify-between gap-1.5 sm:gap-2">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={(element) => {
                          otpRefs.current[index] = element;
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={
                          index === 0 ? "one-time-code" : "off"
                        }
                        maxLength={1}
                        value={digit}
                        required
                        disabled={!otpSent}
                        aria-label={`OTP digit ${index + 1}`}
                        onChange={(event) =>
                          handleOtpChange(index, event.target.value)
                        }
                        onKeyDown={(event) =>
                          handleOtpKeyDown(index, event)
                        }
                        onPaste={
                          index === 0 ? handleOtpPaste : undefined
                        }
                        className="h-[52px] min-w-0 w-full max-w-[52px] rounded-lg border-2 border-[#dce5f5] bg-white text-center text-xl font-semibold text-[#10145f] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-[#f7f9fc] sm:h-[58px] sm:max-w-[58px]"
                      />
                    ))}
                  </div>

                  {/* Resend OTP */}
                  <div className="flex shrink-0 flex-col items-center">
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={!otpSent || timer > 0 || sending}
                      className="flex h-[52px] items-center justify-center gap-2 rounded-lg border border-blue-400 px-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60 sm:h-[58px] sm:px-4"
                    >
                      {sending ? "Sending..." : "Resend OTP"}
                      <RefreshCw size={17} />
                    </button>

                    <p className="mt-1.5 text-xs text-[#707cb0]">
                      Resend in{" "}
                      <span className="font-semibold">
                        {formattedTimer}
                      </span>
                    </p>
                  </div>
                </div>

                {!otpSent && (
                  <p className="mt-2 text-xs text-[#7884b0]">
                    Enter your email or phone number and select
                    Send OTP to enable verification.
                  </p>
                )}
              </div>

              {/* New password */}
              <div>
                <label
                  htmlFor="newPassword"
                  className="mb-2 block text-sm font-semibold"
                >
                  New Password{" "}
                  <span className="text-red-500">*</span>
                </label>

                <div className="flex h-[51px] items-center overflow-hidden rounded-lg border border-[#d5e1f3] bg-white transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                  <div className="flex h-full w-14 shrink-0 items-center justify-center border-r border-[#e6edf8] text-[#42669e]">
                    <LockKeyhole size={25} />
                  </div>

                  <input
                    id="newPassword"
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(event) =>
                      setNewPassword(event.target.value)
                    }
                    placeholder="Enter new password"
                    minLength={8}
                    required
                    className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#7884b0]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle new password visibility"
                    className="flex h-full shrink-0 items-center px-3 text-[#707cb0] hover:text-blue-600"
                  >
                    {showPassword ? (
                      <Eye size={20} />
                    ) : (
                      <EyeOff size={20} />
                    )}
                  </button>
                </div>

                {/* Password requirements */}
                <div className="mt-2 rounded-lg bg-[#eff7ff] px-4 py-3">
                  <div className="space-y-1.5">
                    {passwordRules.map((rule) => (
                      <div
                        key={rule.label}
                        className={`flex items-center gap-2 text-xs ${
                          rule.valid
                            ? "text-emerald-600"
                            : "text-[#6575ae]"
                        }`}
                      >
                        <Check
                          size={16}
                          strokeWidth={2.5}
                          className="shrink-0"
                        />

                        <span>{rule.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Confirm new password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold"
                >
                  Confirm New Password{" "}
                  <span className="text-red-500">*</span>
                </label>

                <div className="flex h-[51px] items-center overflow-hidden rounded-lg border border-[#d5e1f3] bg-white transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                  <div className="flex h-full w-14 shrink-0 items-center justify-center border-r border-[#e6edf8] text-[#42669e]">
                    <LockKeyhole size={25} />
                  </div>

                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    placeholder="Confirm new password"
                    minLength={8}
                    required
                    className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#7884b0]"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label="Toggle confirm password visibility"
                    className="flex h-full shrink-0 items-center px-3 text-[#707cb0] hover:text-blue-600"
                  >
                    {showConfirmPassword ? (
                      <Eye size={20} />
                    ) : (
                      <EyeOff size={20} />
                    )}
                  </button>
                </div>

                {confirmPassword.length > 0 &&
                  newPassword !== confirmPassword && (
                    <p className="mt-1.5 text-xs text-red-500">
                      Passwords do not match.
                    </p>
                  )}
              </div>

              {/* Reset Password */}
              <button
                type="submit"
                disabled={
                  loading ||
                  !otpSent ||
                  otp.some((digit) => !digit) ||
                  newPassword.length < 8 ||
                  newPassword !== confirmPassword
                }
                className="flex h-[57px] w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 text-base font-semibold text-white shadow-md shadow-blue-100 transition hover:from-blue-700 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Resetting..." : "Reset Password"}
                <ArrowRight size={23} />
              </button>
            </form>

            {/* Security footer */}
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#6877ad]">
              <ShieldCheck size={18} className="shrink-0 text-[#536d9f]" />
              <span>Your information is secure and encrypted</span>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}

function UsersFeatureIcon({ size = 30, ...props }) {
  return <ShieldCheck size={size} {...props} />;
}