"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Building2,
  CheckCircle,
  Globe,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  Phone,
  Save,
  Settings,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";
import { useHospitalAuth } from "@/context/HospitalAuthContext";
import {
  changeHospitalPassword,
  getHospitalPreferences,
  updateHospitalPreferences,
  updateHospitalProfile,
} from "@/services/hospitalAuthService";

const emptyProfile = {
  name: "",
  hfrId: "",
  email: "",
  phone: "",
  website: "",
  address: "",
  about: "",
};

const defaultPreferences = {
  permissionRequests: true,
  recordSharing: true,
  labResults: true,
  weeklySummary: false,
};

function SettingsPageContent() {
  const { profile: authProfile, refreshProfile } = useHospitalAuth();

  const [profileDraft, setProfileDraft] = useState(null);
  const profile =
    profileDraft ??
    (authProfile
      ? {
          name: authProfile.hospitalName || authProfile.name || "",
          hfrId: authProfile.hfrId || "",
          email: authProfile.email || "",
          phone: authProfile.phone || "",
          website: authProfile.website || "",
          address: authProfile.address || "",
          about: authProfile.about || "",
        }
      : emptyProfile);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState(null);

  const [password, setPassword] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState(null);

  const [preferences, setPreferences] = useState(defaultPreferences);
  const [preferencesSaving, setPreferencesSaving] = useState(false);
  const [preferencesMessage, setPreferencesMessage] = useState(null);

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  useEffect(() => {
    let active = true;

    getHospitalPreferences()
      .then((data) => {
        if (!active || !data) return;

        setPreferences({
          permissionRequests: Boolean(data.permissionRequests),
          recordSharing: Boolean(data.recordSharing),
          labResults: Boolean(data.labResults),
          weeklySummary: Boolean(data.weeklySummary),
        });
      })
      .catch(() => {
        // Keep default preferences when the request fails.
      });

    return () => {
      active = false;
    };
  }, []);

  const isVerified =
    (authProfile?.status || "").toUpperCase() === "ACTIVE";

  const handleProfileChange = (event) => {
    const { name, value } = event.target;

    setProfileDraft((previous) => ({
      ...(previous ?? profile),
      [name]: value,
    }));

    setProfileMessage(null);
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();

    if (profileSaving) return;

    setProfileSaving(true);
    setProfileMessage(null);

    try {
      await updateHospitalProfile({
        name: profile.name.trim(),
        hospitalName: profile.name.trim(),
        email: profile.email.trim(),
        phone: profile.phone.trim(),
        website: profile.website.trim(),
        address: profile.address.trim(),
        about: profile.about.trim(),
      });

      await refreshProfile();
      setProfileDraft(null);

      setProfileMessage({
        type: "success",
        text: "Hospital profile updated successfully.",
      });
    } catch (error) {
      setProfileMessage({
        type: "error",
        text: error.message || "Unable to update the hospital profile.",
      });
    } finally {
      setProfileSaving(false);
    }
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPassword((previous) => ({
      ...previous,
      [name]: value,
    }));

    setPasswordMessage(null);
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    if (passwordSaving) return;

    setPasswordMessage(null);

    if (password.next !== password.confirm) {
      setPasswordMessage({
        type: "error",
        text: "New passwords do not match.",
      });
      return;
    }

    if (password.next.length < 8) {
      setPasswordMessage({
        type: "error",
        text: "Password must be at least 8 characters long.",
      });
      return;
    }

    setPasswordSaving(true);

    try {
      await changeHospitalPassword(password.current, password.next);

      setPassword({ current: "", next: "", confirm: "" });
      setPasswordMessage({
        type: "success",
        text: "Password updated successfully.",
      });
    } catch (error) {
      setPasswordMessage({
        type: "error",
        text: error.message || "Unable to update the password.",
      });
    } finally {
      setPasswordSaving(false);
    }
  };

  const togglePreference = (key) => {
    setPreferences((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));

    setPreferencesMessage(null);
  };

  const handlePreferencesSubmit = async () => {
    if (preferencesSaving) return;

    setPreferencesSaving(true);
    setPreferencesMessage(null);

    try {
      await updateHospitalPreferences(preferences);

      setPreferencesMessage({
        type: "success",
        text: "Notification preferences saved successfully.",
      });
    } catch (error) {
      setPreferencesMessage({
        type: "error",
        text: error.message || "Unable to save notification preferences.",
      });
    } finally {
      setPreferencesSaving(false);
    }
  };

  const preferenceItems = [
    {
      key: "permissionRequests",
      title: "Permission Requests",
      description: "Get notified when another hospital requests record access.",
    },
    {
      key: "recordSharing",
      title: "Record Sharing Updates",
      description: "Receive alerts when a record is shared, viewed or expires.",
    },
    {
      key: "labResults",
      title: "Lab & Imaging Results",
      description: "Notify me when new lab or imaging reports become available.",
    },
    {
      key: "weeklySummary",
      title: "Weekly Summary Email",
      description: "A weekly digest of patients, prescriptions and records.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6">

        {/* Page Header */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Link
              href="/hospital/dashboard"
              className="hover:text-blue-600"
            >
              Dashboard
            </Link>

            <ArrowRight size={14} />

            <span className="font-medium text-blue-600">
              Settings
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Settings size={23} />
                </div>

                <h1 className="text-2xl font-bold text-slate-800">
                  Hospital Settings
                </h1>
              </div>

              <p className="text-sm text-slate-500">
                Manage your hospital profile, security and notification preferences.
              </p>
            </div>

            <div
              className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold ${
                isVerified
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-orange-200 bg-orange-50 text-orange-700"
              }`}
            >
              <ShieldCheck size={18} />
              {isVerified ? "Verified Hospital" : "Verification Pending"}
            </div>
          </div>
        </section>

        {/* Hospital Profile */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 bg-blue-50/60 p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-blue-100 text-blue-700">
                {authProfile?.logoUrl ? (
                  <img
                    src={authProfile.logoUrl}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Building2 size={30} />
                )}
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {profile.name || "Hospital Profile"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  HFR ID: {profile.hfrId || "Not assigned"}
                </p>

                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-blue-700 shadow-sm">
                  <CheckCircle size={13} />
                  {isVerified ? "Verified Profile" : "Pending Verification"}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled
              title="Logo upload is not available yet"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-400"
            >
              Change Logo
            </button>
          </div>

          <form onSubmit={handleProfileSubmit} className="space-y-5 p-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="hospital-name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Hospital Name <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Building2
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="hospital-name"
                    name="name"
                    type="text"
                    value={profile.name}
                    onChange={handleProfileChange}
                    required
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hospital-hfr"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  HFR ID
                </label>

                <div className="relative">
                  <ShieldCheck
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="hospital-hfr"
                    name="hfrId"
                    type="text"
                    value={profile.hfrId}
                    readOnly
                    className={`${inputClass} cursor-not-allowed bg-slate-50 pl-10 text-slate-500`}
                  />
                </div>

                <p className="mt-1.5 text-xs text-slate-400">
                  HFR ID is issued by the health registry and cannot be changed.
                </p>
              </div>

              <div>
                <label
                  htmlFor="hospital-email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email Address <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="hospital-email"
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    required
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hospital-phone"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Phone Number <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Phone
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="hospital-phone"
                    name="phone"
                    type="tel"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    required
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="hospital-website"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Website
                </label>

                <div className="relative">
                  <Globe
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="hospital-website"
                    name="website"
                    type="text"
                    value={profile.website}
                    onChange={handleProfileChange}
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="hospital-address"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Address
                </label>

                <div className="relative">
                  <MapPin
                    size={17}
                    className="pointer-events-none absolute left-3 top-3 text-slate-400"
                  />

                  <textarea
                    id="hospital-address"
                    name="address"
                    rows={2}
                    value={profile.address}
                    onChange={handleProfileChange}
                    className={`${inputClass} resize-none pl-10`}
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="hospital-about"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  About Hospital
                </label>

                <textarea
                  id="hospital-about"
                  name="about"
                  rows={3}
                  value={profile.about}
                  onChange={handleProfileChange}
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-200 pt-5">
              <button
                type="submit"
                disabled={profileSaving}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {profileSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>

            {profileMessage && (
              <div
                className={`flex items-center gap-2 rounded-xl border p-4 text-sm font-medium ${
                  profileMessage.type === "success"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {profileMessage.type === "success" && <CheckCircle size={18} />}
                {profileMessage.text}
              </div>
            )}
          </form>
        </section>

        {/* Security + Preferences */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Password */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-red-50 p-2 text-red-600">
                <Lock size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Account & Security
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Update the password used to access this account.
                </p>
              </div>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="current-password"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Current Password
                </label>

                <div className="relative">
                  <UserRound
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="current-password"
                    name="current"
                    type="password"
                    value={password.current}
                    onChange={handlePasswordChange}
                    required
                    placeholder="Enter current password"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="new-password"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  New Password
                </label>

                <div className="relative">
                  <KeyRound
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="new-password"
                    name="next"
                    type="password"
                    value={password.next}
                    onChange={handlePasswordChange}
                    required
                    placeholder="At least 8 characters"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="confirm-password"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Confirm New Password
                </label>

                <div className="relative">
                  <KeyRound
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="confirm-password"
                    name="confirm"
                    type="password"
                    value={password.confirm}
                    onChange={handlePasswordChange}
                    required
                    placeholder="Re-enter new password"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={passwordSaving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Lock size={17} />
                {passwordSaving ? "Updating..." : "Update Password"}
              </button>

              {passwordMessage && (
                <div
                  className={`rounded-lg border p-3 text-xs font-medium ${
                    passwordMessage.type === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {passwordMessage.text}
                </div>
              )}
            </form>
          </section>

          {/* Preferences */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                <Bell size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Notification Preferences
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Choose which hospital updates you want to receive.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {preferenceItems.map((item) => {
                const enabled = preferences[item.key];

                return (
                  <div
                    key={item.key}
                    className="flex items-start justify-between gap-4 rounded-lg border border-slate-100 bg-slate-50 p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={`Toggle ${item.title}`}
                      onClick={() => togglePreference(item.key)}
                      className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition ${
                        enabled ? "bg-blue-600" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
                          enabled ? "left-5" : "left-0.5"
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handlePreferencesSubmit}
              disabled={preferencesSaving}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={17} />
              {preferencesSaving ? "Saving..." : "Save Preferences"}
            </button>

            {preferencesMessage && (
              <div
                className={`mt-4 flex items-center gap-2 rounded-lg border p-3 text-xs font-medium ${
                  preferencesMessage.type === "success"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {preferencesMessage.type === "success" && (
                  <CheckCircle size={16} />
                )}
                {preferencesMessage.text}
              </div>
            )}
          </section>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <HospitalLayout>
      <SettingsPageContent />
    </HospitalLayout>
  );
}
