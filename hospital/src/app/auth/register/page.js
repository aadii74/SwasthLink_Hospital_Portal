"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Building2,
  MapPin,
  IdCard,
  UserRound,
  Mail,
  Phone,
  FileText,
  CloudUpload,
  LockKeyhole,
  ShieldCheck,
  Eye,
  EyeOff,
  UsersRound,
  ClipboardList,
  BarChart3,
  Info,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

const API_URL = `${API_BASE_URL}/api/hospital/register`;

const initialFormData = {
  hospitalName: "",
  address: "",
  hfrId: "",
  ownerName: "",
  ownerAadhaar: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

const features = [
  {
    icon: ShieldCheck,
    title: "Government Compliant",
    description: "Secure & verified onboarding",
  },
  {
    icon: ClipboardList,
    title: "Seamless Digital Records",
    description: "Better patient care",
  },
  {
    icon: UsersRound,
    title: "Connect & Collaborate",
    description: "With patients and healthcare partners",
  },
  {
    icon: BarChart3,
    title: "Build a Healthier Tomorrow",
    description: "Together for a healthier India",
  },
];

const fields = [
  {
    name: "hospitalName",
    label: "Hospital Name",
    placeholder: "Enter hospital name",
    icon: Building2,
    type: "text",
    autoComplete: "organization",
  },
  {
    name: "address",
    label: "Hospital Address",
    placeholder: "Enter complete address",
    icon: MapPin,
    type: "text",
    autoComplete: "street-address",
  },
  {
    name: "hfrId",
    label: "HFR ID",
    placeholder: "Enter your Hospital Facility Registry ID",
    icon: IdCard,
    type: "text",
    info: true,
  },
  {
    name: "ownerName",
    label: "Owner Name",
    placeholder: "Enter owner's full name",
    icon: UserRound,
    type: "text",
    autoComplete: "name",
  },
  {
    name: "ownerAadhaar",
    label: "Owner Aadhaar Number",
    placeholder: "XXXX XXXX XXXX",
    icon: IdCard,
    type: "text",
    info: true,
  },
  {
    name: "email",
    label: "Official Email ID",
    placeholder: "Enter official email address",
    icon: Mail,
    type: "email",
    autoComplete: "email",
  },
];

/*
  IMPORTANT:
  InputField ko HospitalRegisterPage ke bahar rakha gaya hai.
  Isse parent component ke har render par InputField ka
  component identity change nahi hoga.
*/

function InputField({ field, value, onChange }) {
  const Icon = field.icon;

  return (
    <div className="flex min-w-0 gap-3 rounded-xl border border-[#dce7f7] bg-white p-3 transition focus-within:border-blue-400">
      <div className="flex w-10 shrink-0 justify-center border-r border-[#e6edf8] pr-3 pt-2 text-[#164e8d]">
        <Icon size={25} strokeWidth={2.1} />
      </div>

      <div className="min-w-0 flex-1">
        <label
          htmlFor={field.name}
          className="mb-2 flex flex-wrap items-center gap-1 text-sm font-semibold text-[#10145f]"
        >
          {field.label}

          <span className="text-red-500">*</span>

          {field.info && (
            <Info
              size={15}
              className="ml-1 text-blue-700"
              aria-label="Required verification information"
            />
          )}
        </label>

        <input
          id={field.name}
          name={field.name}
          type={field.type}
          value={value}
          onChange={onChange}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete || "off"}
          required
          maxLength={
            field.name === "ownerAadhaar" ? 14 : undefined
          }
          inputMode={
            field.name === "ownerAadhaar" ? "numeric" : undefined
          }
          className="h-10 w-full min-w-0 rounded-lg border border-[#d5e1f3] px-3 text-sm text-[#10145f] outline-none transition placeholder:text-[#7884b0] focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>
    </div>
  );
}

export default function HospitalRegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState(initialFormData);

  const [kirayanama, setKirayanama] = useState(null);
  const [fileName, setFileName] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Update input values without resetting the input element.

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrorMessage("");
    setSuccessMessage("");
  }

  // Handle Kirayanama document upload.

  function handleFileChange(e) {
    const file = e.target.files?.[0] || null;

    setErrorMessage("");
    setSuccessMessage("");

    if (!file) {
      setKirayanama(null);
      setFileName("");
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      setErrorMessage(
        "Please upload a PDF, JPG or PNG file."
      );

      e.target.value = "";
      setKirayanama(null);
      setFileName("");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage(
        "File size must not exceed 5 MB."
      );

      e.target.value = "";
      setKirayanama(null);
      setFileName("");
      return;
    }

    setKirayanama(file);
    setFileName(file.name);
  }

  // Submit registration form.

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    setErrorMessage("");
    setSuccessMessage("");

    const {
      hospitalName,
      address,
      hfrId,
      ownerName,
      ownerAadhaar,
      email,
      phone,
      password,
      confirmPassword,
    } = formData;

    // 1. Required field validation.

    if (
      !hospitalName.trim() ||
      !address.trim() ||
      !hfrId.trim() ||
      !ownerName.trim() ||
      !ownerAadhaar.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setErrorMessage(
        "Please fill in all required fields."
      );
      return;
    }

    // 2. Email validation.

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      setErrorMessage(
        "Please enter a valid email address."
      );
      return;
    }

    // 3. Phone validation.

    if (!/^[0-9]{10}$/.test(phone)) {
      setErrorMessage(
        "Enter a valid 10-digit mobile number."
      );
      return;
    }

    // 4. Aadhaar format validation.

    const aadhaar = ownerAadhaar.replace(/\s/g, "");

    if (!/^[0-9]{12}$/.test(aadhaar)) {
      setErrorMessage(
        "Please enter a valid 12-digit Aadhaar number."
      );
      return;
    }

    // 5. Password strength validation.

    const strongPassword =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d\s])\S{8,}$/;

    if (!strongPassword.test(password)) {
      setErrorMessage(
        "Password must contain at least 8 characters, a letter, a number and a symbol."
      );
      return;
    }

    // 6. Password matching validation.

    if (password !== confirmPassword) {
      setErrorMessage(
        "Password and Confirm Password do not match."
      );
      return;
    }

    // 7. Kirayanama validation.

    if (!kirayanama) {
      setErrorMessage(
        "Please upload your Kirayanama document."
      );
      return;
    }

    setLoading(true);

    try {
      // Create multipart request containing text and file.

      const data = new FormData();

      data.append("hospitalName", hospitalName.trim());
      data.append("address", address.trim());
      data.append("hfrId", hfrId.trim());
      data.append("ownerName", ownerName.trim());

      data.append("ownerAadhaar", aadhaar);

      data.append(
        "email",
        email.trim().toLowerCase()
      );

      data.append("phone", `+91${phone}`);
      data.append("password", password);
      data.append("kirayanama", kirayanama);

      // Connect to Spring Boot backend.

      const response = await fetch(API_URL, {
        method: "POST",
        body: data,
      });

      const contentType =
        response.headers.get("content-type") || "";

      let result = {};

      if (contentType.includes("application/json")) {
        result = await response.json();
      } else {
        const responseText = await response.text();
        result = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
            result.detail ||
            `Registration failed (${response.status}).`
        );
      }

      setSuccessMessage(
        result.message ||
          "Hospital registration submitted successfully."
      );

      // Persist the verification context, then continue to the OTP page.

      const identifier = email.trim().toLowerCase();

      sessionStorage.setItem(
        "swasthlink_verification",
        JSON.stringify({
          identifier,
          email: identifier,
          hospitalId: result.hospitalId ?? null,
          devOtp: result.devOtp ?? null,
          message: result.message ?? "",
        })
      );

      // Clear sensitive fields only after successful submission.

      setFormData((previous) => ({
        ...previous,
        password: "",
        confirmPassword: "",
        ownerAadhaar: "",
      }));

      setKirayanama(null);
      setFileName("");

      router.push(
        `/auth/verification?identifier=${encodeURIComponent(identifier)}`
      );

    } catch (error) {
      if (error instanceof TypeError) {
        setErrorMessage(
          "Unable to connect to the backend. Check whether the Spring Boot server is running."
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

      <div className="absolute inset-0 bg-gradient-to-r from-[#eaf6ff]/95 via-[#eaf6ff]/85 to-[#eaf6ff]/75" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 items-center gap-8 px-4 py-6 lg:grid-cols-[0.76fr_1.24fr] lg:px-10 xl:px-16">

        {/* LEFT BRANDING PANEL */}

        <section className="mx-auto w-full max-w-[500px] lg:mx-0">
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

          <h1 className="text-4xl font-extrabold leading-tight sm:text-[42px]">
            Empowering Healthcare Institutions for a{" "}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Healthier India
            </span>
          </h1>

          <p className="mt-4 max-w-md text-base leading-6 text-[#5f70ad]">
            Register your hospital with SwasthLink and be a part
            of India&apos;s digital health ecosystem.
          </p>

          <div className="mt-6 space-y-4">
            {features.map(
              ({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white bg-white/95 text-blue-600 shadow-md">
                    <Icon size={27} strokeWidth={2.3} />
                  </div>

                  <div>
                    <h3 className="text-[15px] font-bold">
                      {title}
                    </h3>

                    <p className="mt-0.5 text-sm text-[#6575ae]">
                      {description}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="mt-7 hidden lg:block">
            <p className="font-serif text-2xl italic text-blue-800">
              “Stronger Hospitals
              <br />
              Brighter Communities”
            </p>

            <div className="ml-20 mt-2 h-1 w-24 -rotate-6 rounded-full bg-teal-400" />
          </div>
        </section>

        {/* REGISTRATION CARD */}

        <section className="mx-auto w-full max-w-[900px]">
          <div className="rounded-[22px] border border-white bg-white/95 p-5 shadow-[0_20px_70px_rgba(42,111,180,0.15)] backdrop-blur-xl sm:p-7 lg:p-8">

            {/* Heading */}

            <div className="flex items-start gap-4">
              <div className="hidden h-[72px] w-[72px] shrink-0 items-center justify-center rounded-xl bg-[#eff7ff] text-[#164e8d] sm:flex">
                <Building2 size={43} strokeWidth={1.9} />
              </div>

              <div>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-[36px]">
                  Hospital Registration
                </h2>

                <p className="mt-1 text-base text-[#4f659f] sm:text-lg">
                  Create your hospital account to join SwasthLink
                </p>

                <p className="mt-1 text-sm text-[#7180ae]">
                  Provide the necessary details to get started.
                  Your information is secure with us.
                </p>
              </div>
            </div>

            {/* Progress indicator */}

            <div className="relative mx-4 mb-6 mt-5">
              <div className="absolute left-[8%] right-[8%] top-5 h-[3px] bg-[#d9e3f3]" />

              <div className="absolute left-[8%] top-5 h-[3px] w-[34%] bg-gradient-to-r from-blue-600 to-sky-400" />

              <div className="relative grid grid-cols-3">
                {[
                  {
                    number: "1",
                    label: "Basic Details",
                    active: true,
                  },
                  {
                    number: "2",
                    label: "Verification",
                    active: false,
                  },
                  {
                    number: "3",
                    label: "Complete",
                    active: false,
                  },
                ].map((step) => (
                  <div
                    key={step.number}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <div
                      className={`z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-base font-bold ${
                        step.active
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-[#d6e1f3] bg-[#f2f6fb] text-[#5d6f9f]"
                      }`}
                    >
                      {step.number}
                    </div>

                    <span
                      className={`text-center text-xs font-medium sm:text-sm ${
                        step.active
                          ? "text-blue-600"
                          : "text-[#6575ae]"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Registration Form */}

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">

                {/* Text input fields */}

                {fields.map((field) => (
                  <InputField
                    key={field.name}
                    field={field}
                    value={formData[field.name]}
                    onChange={handleChange}
                  />
                ))}

                {/* Phone */}

                <div className="flex min-w-0 gap-3 rounded-xl border border-[#dce7f7] bg-white p-3">
                  <div className="flex w-10 shrink-0 justify-center border-r border-[#e6edf8] pr-3 pt-2 text-[#164e8d]">
                    <Phone size={25} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Phone Number{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <div className="flex h-10 min-w-0 overflow-hidden rounded-lg border border-[#d5e1f3] focus-within:border-blue-500">
                      <span className="flex items-center border-r border-[#d5e1f3] px-2 text-sm">
                        +91
                      </span>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          const digits = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10);

                          setFormData((previous) => ({
                            ...previous,
                            phone: digits,
                          }));

                          setErrorMessage("");
                          setSuccessMessage("");
                        }}
                        placeholder="98765 43210"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        required
                        maxLength={10}
                        className="min-w-0 flex-1 px-2 text-sm outline-none placeholder:text-[#7884b0]"
                      />
                    </div>
                  </div>
                </div>

                {/* Kirayanama */}

                <div className="flex min-w-0 gap-3 rounded-xl border border-[#dce7f7] bg-white p-3">
                  <div className="flex w-10 shrink-0 justify-center border-r border-[#e6edf8] pr-3 pt-2 text-[#164e8d]">
                    <FileText size={25} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <label className="mb-2 flex flex-wrap items-center gap-1 text-sm font-semibold">
                      Rental Agreement (Lease Agreement)
                      <span className="text-red-500">*</span>

                      <Info
                        size={15}
                        className="text-blue-700"
                      />
                    </label>

                    <label className="flex min-h-[76px] cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-blue-400 bg-[#f9fcff] px-2 py-2 text-center transition hover:bg-blue-50">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={handleFileChange}
                      />

                      <div className="flex items-center gap-2">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e1f2ff] text-blue-600">
                          <CloudUpload size={25} />
                        </span>

                        <span className="min-w-0">
                          <span className="block break-all text-sm font-semibold text-[#10145f]">
                            {fileName || "Upload Rental Agreement"}
                          </span>

                          <span className="mt-1 block text-xs text-[#7180ae]">
                            PDF, JPG or PNG (Max 5 MB)
                          </span>
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Password */}

                <div className="flex min-w-0 gap-3 rounded-xl border border-[#dce7f7] bg-white p-3">
                  <div className="flex w-10 shrink-0 justify-center border-r border-[#e6edf8] pr-3 pt-2 text-[#164e8d]">
                    <LockKeyhole size={25} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="password"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Password{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <div className="flex h-10 min-w-0 rounded-lg border border-[#d5e1f3] focus-within:border-blue-500">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Create a strong password"
                        autoComplete="new-password"
                        required
                        minLength={8}
                        className="min-w-0 flex-1 rounded-l-lg px-2 text-sm outline-none placeholder:text-[#7884b0]"
                      />

                      <button
                        type="button"
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                        onClick={() =>
                          setShowPassword((previous) => !previous)
                        }
                        className="px-2 text-[#6575ae]"
                      >
                        {showPassword ? (
                          <Eye size={19} />
                        ) : (
                          <EyeOff size={19} />
                        )}
                      </button>
                    </div>

                    <p className="mt-1.5 text-[10px] text-[#7180ae]">
                      Minimum 8 characters with letters, numbers and a symbol.
                    </p>
                  </div>
                </div>

                {/* Confirm Password */}

                <div className="flex min-w-0 gap-3 rounded-xl border border-[#dce7f7] bg-white p-3">
                  <div className="flex w-10 shrink-0 justify-center border-r border-[#e6edf8] pr-3 pt-2 text-[#164e8d]">
                    <LockKeyhole size={25} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Confirm Password{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <div className="flex h-10 min-w-0 rounded-lg border border-[#d5e1f3] focus-within:border-blue-500">
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={
                          showConfirmPassword ? "text" : "password"
                        }
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        required
                        minLength={8}
                        className="min-w-0 flex-1 rounded-l-lg px-2 text-sm outline-none placeholder:text-[#7884b0]"
                      />

                      <button
                        type="button"
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        onClick={() =>
                          setShowConfirmPassword((previous) => !previous)
                        }
                        className="px-2 text-[#6575ae]"
                      >
                        {showConfirmPassword ? (
                          <Eye size={19} />
                        ) : (
                          <EyeOff size={19} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Error message */}

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  <AlertCircle
                    size={19}
                    className="mt-0.5 shrink-0"
                  />

                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Success message */}

              {successMessage && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0"
                  />

                  <div>
                    <p className="font-semibold">
                      Registration Submitted
                    </p>

                    <p className="mt-1">
                      {successMessage}
                    </p>

                    <p className="mt-1 text-xs">
                      Your account may require further verification before activation.
                    </p>
                  </div>
                </div>
              )}

              {/* Submit button */}

              <button
                type="submit"
                disabled={loading}
                className="mt-4 flex h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 font-semibold text-white shadow-md shadow-blue-200 transition hover:from-blue-700 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle
                      size={21}
                      className="animate-spin"
                    />
                    Registering...
                  </>
                ) : (
                  <>
                    Continue <ArrowRight size={22} />
                  </>
                )}
              </button>
            </form>

            {/* Security footer */}

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#7180ae]">
              <ShieldCheck
                size={18}
                className="text-[#536d9f]"
              />

              Your information is secure and encrypted
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
