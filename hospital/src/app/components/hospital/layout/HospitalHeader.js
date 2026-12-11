"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  Building2,
  UserRound,
  Settings,
  LogOut,
  X,
  CheckCheck,
} from "lucide-react";

import { useHospitalAuth } from "@/context/HospitalAuthContext";
import { notificationsApi } from "@/services/hospitalApi";

export default function HospitalHeader({ onMenuClick }) {
  const { profile, logout } = useHospitalAuth();

  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);

  const loadNotifications = useCallback(async () => {
    try {
      const [page, count] = await Promise.all([
        notificationsApi.list({ size: 4 }),
        notificationsApi.unreadCount(),
      ]);

      setNotifications(page?.content ?? []);
      setUnread(count?.unread ?? 0);
    } catch {
      // Keep the header usable if notifications cannot be loaded.
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadNotifications();
  }, [loadNotifications]);

  async function handleMarkAllRead() {
    try {
      await notificationsApi.markAllRead();
      setNotifications((previous) =>
        previous.map((notification) => ({ ...notification, unread: false }))
      );
      setUnread(0);
    } catch {
      // Ignore and let the user retry.
    }
  }

  async function handleNotificationClick(notification) {
    if (!notification.unread) return;

    try {
      await notificationsApi.markRead(notification.id);
      setNotifications((previous) =>
        previous.map((item) =>
          item.id === notification.id ? { ...item, unread: false } : item
        )
      );
      setUnread((previous) => Math.max(0, previous - 1));
    } catch {
      // Ignore and let the user retry.
    }
  }

  return (
    <header className="sticky top-0 z-30 flex h-[76px] w-full items-center justify-between gap-3 border-b border-blue-100 bg-white/95 px-4 shadow-sm backdrop-blur-xl sm:px-6 lg:px-7">

      {/* Left section */}
      <div className="flex min-w-0 flex-1 items-center gap-4">

        {/* Sidebar toggle */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-blue-800 transition hover:bg-blue-50"
        >
          <Menu size={25} strokeWidth={2.5} />
        </button>

        {/* Search bar */}
        <div className="relative hidden w-full max-w-[650px] md:block">
          <Search
            size={21}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6077b1]"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search patients, doctors, records..."
            aria-label="Search patients, doctors and records"
            className="h-[44px] w-full rounded-lg border border-blue-200 bg-[#f0f7ff] pl-11 pr-4 text-sm text-[#10145f] outline-none transition placeholder:text-[#6077b1] focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">

        {/* Mobile search button */}
        <button
          type="button"
          aria-label="Search"
          onClick={() => {
            const input = document.getElementById("mobile-hospital-search");

            if (input) {
              input.classList.toggle("hidden");
              input.focus();
            }
          }}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-blue-700 hover:bg-blue-50 md:hidden"
        >
          <Search size={22} />
        </button>

        {/* Notification dropdown */}
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            aria-expanded={showNotifications}
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-blue-800 transition hover:bg-blue-50"
          >
            <Bell size={24} strokeWidth={1.9} />

            {unread > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold text-white">
                {unread}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-14 z-50 w-[320px] overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-2xl sm:w-[360px]">

              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h3 className="font-bold text-[#10145f]">
                    Notifications
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {unread > 0
                      ? `You have ${unread} unread notification${unread === 1 ? "" : "s"}`
                      : "You are all caught up"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  aria-label="Close notifications"
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="max-h-[340px] overflow-y-auto">
                {notifications.length === 0 && (
                  <p className="px-5 py-8 text-center text-sm text-slate-500">
                    No notifications yet.
                  </p>
                )}

                {notifications.map((notification) => (
                  <button
                    key={notification.id}
                    type="button"
                    onClick={() => handleNotificationClick(notification)}
                    className={`flex w-full gap-3 border-b border-slate-50 px-5 py-4 text-left transition hover:bg-blue-50/60 ${
                      notification.unread ? "bg-blue-50/40" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Bell size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#10145f]">
                        {notification.title}
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {notification.description}
                      </p>

                      <p className="mt-2 text-[11px] text-slate-400">
                        {notification.time}
                      </p>
                    </div>

                    {notification.unread && (
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                    )}
                  </button>
                ))}
              </div>

              <Link
                href="/hospital/notifications"
                onClick={() => setShowNotifications(false)}
                className="flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
              >
                <CheckCheck size={17} />
                View all notifications
              </Link>

              <button
                type="button"
                onClick={handleMarkAllRead}
                className="flex w-full items-center justify-center gap-2 border-t border-slate-100 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <CheckCheck size={17} />
                Mark all as read
              </button>
            </div>
          )}
        </div>

        {/* Hospital profile */}
        <div className="relative">
          <button
            type="button"
            aria-expanded={showProfile}
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex items-center gap-3 rounded-xl p-1.5 text-left transition hover:bg-blue-50"
          >
            {/* Hospital image */}
            <img
              src={
                profile?.logoUrl ||
                "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=120&h=120&q=80"
              }
              alt={profile?.hospitalName || profile?.name || "Hospital"}
              className="h-12 w-12 shrink-0 rounded-full border border-blue-100 object-cover"
            />

            {/* Hospital details */}
            <div className="hidden min-w-0 sm:block">
              <p className="max-w-[190px] truncate text-[15px] font-bold text-[#10145f]">
                {profile?.hospitalName || profile?.name || "Hospital"}
              </p>

              <p className="mt-0.5 text-xs font-medium text-blue-700">
                HFR ID: {profile?.hfrId || "—"}
              </p>
            </div>

            <ChevronDown
              size={19}
              className={`ml-1 hidden text-blue-800 transition sm:block ${
                showProfile ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile dropdown */}
          {showProfile && (
            <div className="absolute right-0 top-16 z-50 w-[245px] overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-2xl">

              <div className="border-b border-slate-100 bg-blue-50/70 px-4 py-4">
                <p className="font-bold text-[#10145f]">
                  {profile?.hospitalName || profile?.name || "Hospital"}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {profile?.email || "—"}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  HFR ID: {profile?.hfrId || "—"}
                </p>

                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {profile?.status === "ACTIVE" ? "Verified Account" : profile?.status || "Account"}
                </span>
              </div>

              <div className="p-2">
                <Link
                  href="/hospital/settings"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-700 transition hover:bg-blue-50"
                >
                  <Building2 size={19} />
                  Hospital Profile
                </Link>

                <Link
                  href="/hospital/settings"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-700 transition hover:bg-blue-50"
                >
                  <UserRound size={19} />
                  Account Details
                </Link>

                <Link
                  href="/hospital/settings"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-700 transition hover:bg-blue-50"
                >
                  <Settings size={19} />
                  Settings
                </Link>

                <div className="my-2 border-t border-slate-100" />

                <button
                  type="button"
                  onClick={logout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={19} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Desktop profile arrow */}
        <button
          type="button"
          aria-label="Toggle profile menu"
          onClick={() => {
            setShowProfile(!showProfile);
            setShowNotifications(false);
          }}
          className="hidden h-[44px] w-[44px] items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-800 shadow-sm transition hover:bg-blue-50 sm:flex"
        >
          <ChevronDown
            size={22}
            className={`transition ${
              showProfile ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile search input */}
      <input
        id="mobile-hospital-search"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search patients, doctors, records..."
        aria-label="Search hospital records"
        className="absolute left-3 right-3 top-[82px] z-40 hidden h-12 rounded-xl border border-blue-200 bg-white px-4 text-sm text-[#10145f] shadow-lg outline-none focus:border-blue-500 md:hidden"
      />
    </header>
  );
}