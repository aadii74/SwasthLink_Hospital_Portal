"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Activity,
  ArrowRight,
  BarChart3,
  ClipboardList,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  UserRound,
  UsersRound,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

export default function HospitalLoginPage() {
  const router = useRouter();

  // Form states
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  // UI states
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Backend API URL
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "http://localhost:8080";

  const LOGIN_API =
    `${API_BASE_URL}/api/hospital/login`;

  // Features
  const features = [
    {
      icon: ClipboardList,
      title: "Manage Patient Records",
      description: "Secure, seamless and unified",
    },
    {
      icon: UsersRound,
      title: "Connect with Patients",
      description: "Build trust and deliver better care",
    },
    {
      icon: ShieldCheck,
      title: "Government Compliant",
      description: "Aligned with national health standards",
    },
    {
      icon: BarChart3,
      title: "Smarter Healthcare",
      description: "Data-driven, for a healthier tomorrow",
    },
  ];

  // Handle login
  async function handleLogin(e) {
    e.preventDefault();

    if (loading) return;

    setErrorMessage("");

    const loginIdentifier = identifier.trim();

    // 1. Validate fields
    if (!loginIdentifier || !password) {
      setErrorMessage(
        "Please enter your email/phone number and password."
      );
      return;
    }

    // 2. Validate email or phone format
    const isEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginIdentifier);

    const isPhone =
      /^\+?[0-9]{10,13}$/.test(
        loginIdentifier.replace(/[\s()-]/g, "")
      );

    if (!isEmail && !isPhone) {
      setErrorMessage(
        "Please enter a valid email address or phone number."
      );
      return;
    }

    setLoading(true);

    try {
      // 3. Send login request to Spring Boot
      const response = await fetch(LOGIN_API, {
        method: "POST",

        // Required for cookie-based session authentication.
        credentials: "include",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          identifier: loginIdentifier,
          password: password,
        }),
      });

      // 4. Read backend response
      const contentType =
        response.headers.get("content-type") || "";

      let result = {};

      if (contentType.includes("application/json")) {
        result = await response.json();
      } else {
        const text = await response.text();
        result = text ? { message: text } : {};
      }

      // 5. Handle unsuccessful login
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error(
            "Invalid email/phone number or password."
          );
        }

        if (response.status === 403) {
          throw new Error(
            result.message ||
              "Your hospital account is not authorized to log in."
          );
        }

        throw new Error(
          result.message ||
            result.detail ||
            `Login failed. Error ${response.status}.`
        );
      }

      // 6. Handle pending hospital verification
      if (result.status === "PENDING_VERIFICATION") {
        let stored = {};

        try {
          stored = JSON.parse(
            sessionStorage.getItem("swasthlink_verification") || "{}"
          );
        } catch {
          stored = {};
        }

        sessionStorage.setItem(
          "swasthlink_verification",
          JSON.stringify({
            ...stored,
            identifier: loginIdentifier,
            email: loginIdentifier,
          })
        );

        router.push(
          `/auth/verification?identifier=${encodeURIComponent(
            loginIdentifier
          )}`
        );
        return;
      }

      // 7. Login successful
      //
      // The backend must establish a valid authenticated
      // session before returning a successful response.

      setPassword("");

      router.replace("/hospital/dashboard");

    } catch (error) {
      if (error instanceof TypeError) {
        setErrorMessage(
          "Unable to connect to the server. Please check whether the backend is running."
        );
      } else {
        setErrorMessage(
          error.message ||
            "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#eaf6ff] font-sans text-[#10145f]">

      {/* Background image */}

      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hospital-bg.png')",
        }}
      />

      {/* Background overlay */}

      <div className="absolute inset-0 bg-gradient-to-r from-[#eaf6ff]/95 via-[#eaf6ff]/80 to-[#eaf6ff]/55" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 items-center gap-10 px-5 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 xl:px-20">

        {/* LEFT SIDE */}

        <section className="mx-auto w-full max-w-[590px] lg:mx-0">

          {/* Logo */}

          <Link
            href="/auth/login"
            className="mb-8 flex items-center gap-3"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-teal-400 text-white shadow-lg">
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
          </Link>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            Empowering Hospitals for a{" "}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Healthier India
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-lg leading-7 text-[#6978b3]">
            Join SwasthLink and be a part of India&apos;s
            Digital Health Ecosystem.
          </p>

          {/* Feature list */}

          <div className="mt-7 space-y-4">
            {features.map(
              ({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white bg-white/95 text-blue-600 shadow-md">
                    <Icon size={27} strokeWidth={2.4} />
                  </div>

                  <div>
                    <h3 className="font-bold">{title}</h3>

                    <p className="mt-0.5 text-sm text-[#6877ad]">
                      {description}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="mt-8 hidden lg:block">
            <p className="font-serif text-2xl italic text-blue-800">
              “Better Care,
              <br />
              Brighter Tomorrows”
            </p>

            <div className="ml-20 mt-2 h-1 w-20 -rotate-12 rounded-full bg-teal-400" />
          </div>
        </section>

        {/* RIGHT SIDE: LOGIN CARD */}

        <section className="mx-auto w-full max-w-[660px]">
          <div className="rounded-[22px] border border-white/90 bg-white/95 px-6 py-9 shadow-[0_20px_70px_rgba(42,111,180,0.15)] backdrop-blur-xl sm:px-10 lg:px-12">

            {/* Card logo */}

            <div className="mb-8 flex items-center justify-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 text-white">
                <Activity size={35} strokeWidth={2.5} />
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

            {/* Heading */}

            <div className="text-center">
              <h1 className="text-3xl font-extrabold sm:text-4xl">
                Hospital Login
              </h1>

              <p className="mx-auto mt-3 max-w-md text-base leading-7 text-[#707cb0]">
                Access your hospital account and continue
                your journey with SwasthLink.
              </p>
            </div>

            {/* Login form */}

            <form
              onSubmit={handleLogin}
              className="mt-8 space-y-6"
            >

              {/* Email / Phone */}

              <div>
                <label
                  htmlFor="identifier"
                  className="mb-2 block text-base font-semibold"
                >
                  Email or Phone Number{" "}
                  <span className="text-red-500">*</span>
                </label>

                <div className="flex h-14 items-center rounded-xl border border-[#d6e1f3] bg-white transition focus-within:border-blue-500">
                  <div className="flex h-8 w-14 items-center justify-center border-r border-[#e1e8f5] text-[#28538d]">
                    <UserRound size={25} />
                  </div>

                  <input
                    id="identifier"
                    name="identifier"
                    type="text"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      setErrorMessage("");
                    }}
                    placeholder="Enter your email or phone number"
                    autoComplete="username"
                    required
                    className="h-full min-w-0 flex-1 rounded-r-xl bg-transparent px-3 text-sm outline-none placeholder:text-[#818ab5]"
                  />
                </div>
              </div>

              {/* Password */}

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-base font-semibold"
                >
                  Password{" "}
                  <span className="text-red-500">*</span>
                </label>

                <div className="flex h-14 items-center rounded-xl border border-[#d6e1f3] bg-white transition focus-within:border-blue-500">
                  <div className="flex h-8 w-14 items-center justify-center border-r border-[#e1e8f5] text-[#28538d]">
                    <LockKeyhole size={25} />
                  </div>

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrorMessage("");
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#818ab5]"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((previous) => !previous)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    className="px-4 text-[#7480b0] hover:text-blue-600"
                  >
                    {showPassword ? (
                      <Eye size={22} />
                    ) : (
                      <EyeOff size={22} />
                    )}
                  </button>
                </div>

                {/* Forgot password */}

                <div className="mt-3 text-right">
                  <Link
                    href="/auth/reset-password"
                    className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Forgot Password?
                  </Link>
                </div>
              </div>

              {/* Error message */}

              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  <AlertCircle
                    size={20}
                    className="mt-0.5 shrink-0"
                  />

                  <p>{errorMessage}</p>
                </div>
              )}

              {/* Login button */}

              <button
                type="submit"
                disabled={loading}
                className="flex h-[60px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-lg font-bold text-white shadow-lg shadow-blue-200 transition hover:from-blue-700 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle
                      size={23}
                      className="animate-spin"
                    />
                    Signing in...
                  </>
                ) : (
                  <>
                    Login
                    <ArrowRight size={25} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}

            <div className="my-7 flex items-center gap-5">
              <div className="h-px flex-1 bg-[#cbd7ef]" />

              <span className="text-sm font-semibold text-[#7883b4]">
                OR
              </span>

              <div className="h-px flex-1 bg-[#cbd7ef]" />
            </div>

            {/* Security information */}

            <div className="flex items-center gap-4 rounded-xl bg-[#eff7ff] px-5 py-4">
              <ShieldCheck
                size={36}
                className="shrink-0 text-[#536d9f]"
              />

              <div>
                <h3 className="font-bold text-[#173a79]">
                  Secure Access
                </h3>

                <p className="mt-1 text-sm text-[#6877ad]">
                  Your data is encrypted and protected
                </p>
              </div>
            </div>

            {/* Registration link */}

            <p className="mt-8 text-center text-sm text-[#7480b0] sm:text-base">
              Don&apos;t have a hospital account?{" "}

              <Link
                href="/auth/register"
                className="ml-1 font-bold text-blue-600 hover:text-blue-800"
              >
                Register Now
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}