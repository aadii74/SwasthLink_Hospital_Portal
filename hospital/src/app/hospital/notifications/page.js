"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Check,
  CheckCheck,
  ClipboardList,
  FileText,
  Settings,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";

import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

const initialNotifications = [
  {
    id: 1,
    type: "request",
    title: "New permission request",
    description:
      "Apollo Hospital has requested emergency access to 2 health records of Rahul Kumar (PAT001).",
    time: "5 minutes ago",
    unread: true,
  },
  {
    id: 2,
    type: "record",
    title: "Lab report ready",
    description:
      "The Complete Blood Count report for Rahul Kumar (PAT001) is now available for review.",
    time: "20 minutes ago",
    unread: true,
  },
  {
    id: 3,
    type: "prescription",
    title: "New prescription created",
    description:
      "Dr. Amit Sharma created prescription PRE001 for Rahul Kumar (PAT001).",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 4,
    type: "system",
    title: "New patient registered",
    description:
      "Anjali Singh (PAT006) was registered successfully at your hospital.",
    time: "2 hours ago",
    unread: false,
  },
  {
    id: 5,
    type: "record",
    title: "Record shared successfully",
    description:
      "Complete Blood Count for Rahul Kumar was shared with Apollo Hospital until 8 Dec 2026.",
    time: "3 hours ago",
    unread: true,
  },
  {
    id: 6,
    type: "request",
    title: "Permission request approved",
    description:
      "MedCare Center was granted access to 3 health records of Sneha Patel (PAT004).",
    time: "1 day ago",
    unread: false,
  },
  {
    id: 7,
    type: "alert",
    title: "Critical lab result detected",
    description:
      "Thyroid Function Test for Vikas Yadav (PAT005) has been flagged as critical. Immediate review required.",
    time: "1 day ago",
    unread: true,
  },
  {
    id: 8,
    type: "system",
    title: "Scheduled system maintenance",
    description:
      "SwasthLink will be unavailable on 5 Dec 2026 from 2:00 AM to 4:00 AM for maintenance.",
    time: "2 days ago",
    unread: false,
  },
];

const typeConfig = {
  request: {
    icon: ShieldCheck,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  record: {
    icon: FileText,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  prescription: {
    icon: ClipboardList,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
  alert: {
    icon: TriangleAlert,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
  },
  system: {
    icon: Settings,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
};

const tabs = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "request", label: "Requests" },
  { id: "record", label: "Records" },
  { id: "system", label: "System" },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeTab, setActiveTab] = useState("all");

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (activeTab === "all") {
      return true;
    }

    if (activeTab === "unread") {
      return notification.unread;
    }

    if (activeTab === "record") {
      return (
        notification.type === "record" ||
        notification.type === "prescription"
      );
    }

    if (activeTab === "system") {
      return (
        notification.type === "system" ||
        notification.type === "alert"
      );
    }

    return notification.type === activeTab;
  });

  const getTabCount = (tabId) => {
    if (tabId === "all") {
      return notifications.length;
    }

    if (tabId === "unread") {
      return unreadCount;
    }

    if (tabId === "record") {
      return notifications.filter(
        (notification) =>
          notification.type === "record" ||
          notification.type === "prescription"
      ).length;
    }

    if (tabId === "system") {
      return notifications.filter(
        (notification) =>
          notification.type === "system" ||
          notification.type === "alert"
      ).length;
    }

    return notifications.filter(
      (notification) => notification.type === tabId
    ).length;
  };

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  return (
    <HospitalLayout>
      <div className="space-y-6">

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
              Notifications
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Bell size={23} />
                </div>

                <h1 className="text-2xl font-bold text-slate-800">
                  Notifications
                </h1>
              </div>

              <p className="text-sm text-slate-500">
                Stay updated with requests, records and hospital activity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700">
                <Bell size={17} />
                {unreadCount} Unread
              </span>

              <button
                type="button"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <CheckCheck size={18} />
                Mark All as Read
              </button>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            const count = getTabCount(tab.id);

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {tab.label}

                <span
                  className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Notification list */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {filteredNotifications.length > 0 ? (
            <div>
              {filteredNotifications.map((notification) => {
                const config =
                  typeConfig[notification.type] || typeConfig.system;
                const Icon = config.icon;

                return (
                  <div
                    key={notification.id}
                    className={`flex gap-4 border-b border-slate-100 p-5 transition hover:bg-slate-50 ${
                      notification.unread ? "bg-blue-50/40" : "bg-white"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${config.iconBg}`}
                    >
                      <Icon size={21} className={config.iconColor} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-sm font-bold text-slate-800">
                          {notification.title}
                        </h2>

                        {notification.unread && (
                          <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                            New
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {notification.description}
                      </p>

                      <p className="mt-2 text-xs text-slate-400">
                        {notification.time}
                      </p>
                    </div>

                    {notification.unread && (
                      <button
                        type="button"
                        onClick={() => markAsRead(notification.id)}
                        title="Mark as read"
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-green-200 hover:bg-green-50 hover:text-green-700"
                      >
                        <Check size={15} />
                        Mark read
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Bell size={26} />
              </div>

              <p className="font-semibold text-slate-700">
                No notifications here
              </p>

              <p className="mt-1 max-w-sm text-sm text-slate-500">
                You are all caught up. New requests and record activity will
                appear in this list.
              </p>

              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                View All Notifications
              </button>
            </div>
          )}

          <div className="border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
            Showing {filteredNotifications.length} notifications
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
}
