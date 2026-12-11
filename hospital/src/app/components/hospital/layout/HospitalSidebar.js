"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  LayoutDashboard,
  Users,
  Stethoscope,
  FileText,
  ClipboardList,
  FlaskConical,
  Image as ImageIcon,
  ShieldCheck,
  Share2,
  ChartNoAxesColumn,
  Bell,
  Settings,
  LogOut,
  HeartPulse,
  X,
} from "lucide-react";

import { useHospitalAuth } from "@/context/HospitalAuthContext";
import {
  notificationsApi,
  permissionRequestsApi,
} from "@/services/hospitalApi";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/hospital/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Patients",
    href: "/hospital/patients",
    icon: Users,
  },
  {
    label: "Doctors",
    href: "/hospital/doctors",
    icon: Stethoscope,
  },
  {
    label: "Health Records",
    href: "/hospital/health-records",
    icon: FileText,
  },
  {
    label: "Prescriptions",
    href: "/hospital/prescriptions",
    icon: ClipboardList,
  },
  {
    label: "Lab Reports",
    href: "/hospital/lab-reports",
    icon: FlaskConical,
  },
  {
    label: "Imaging Reports",
    href: "/hospital/imaging-reports",
    icon: ImageIcon,
  },
  {
    label: "Permission Requests",
    href: "/hospital/permissions",
    icon: ShieldCheck,
  },
  {
    label: "Share Records",
    href: "/hospital/share-records",
    icon: Share2,
  },
  {
    label: "Reports",
    href: "/hospital/reports",
    icon: ChartNoAxesColumn,
  },
  {
    label: "Notifications",
    href: "/hospital/notifications",
    icon: Bell,
  },
];

const bottomItems = [
  {
    label: "Settings",
    href: "/hospital/settings",
    icon: Settings,
  },
];

export default function HospitalSidebar({
  mobileOpen = false,
  onClose,
}) {
  const pathname = usePathname();
  const { logout } = useHospitalAuth();

  const [pendingPermissions, setPendingPermissions] = useState(0);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadBadges() {
      const [permissions, notifications] = await Promise.allSettled([
        permissionRequestsApi.list({ status: "PENDING", size: 1 }),
        notificationsApi.unreadCount(),
      ]);

      if (!active) return;

      if (permissions.status === "fulfilled") {
        setPendingPermissions(permissions.value?.totalElements ?? 0);
      }

      if (notifications.status === "fulfilled") {
        setUnreadNotifications(notifications.value?.unread ?? 0);
      }
    }

    loadBadges();

    return () => {
      active = false;
    };
  }, [pathname]);

  function badgeCount(item) {
    if (item.label === "Permission Requests") return pendingPermissions;
    if (item.label === "Notifications") return unreadNotifications;
    return 0;
  }

  function isActive(href) {
    if (href === "/hospital/dashboard") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function renderNavigationItem(item) {
    const Icon = item.icon;
    const active = isActive(item.href);
    const badge = badgeCount(item);

    return (
      <Link
        key={item.label}
        href={item.href}
        onClick={onClose}
        className={`group flex min-h-[49px] items-center gap-3 rounded-xl px-3.5 py-3 transition-all duration-200 ${
          active
            ? "bg-blue-600 text-white shadow-lg shadow-blue-950/20"
            : "text-blue-50 hover:bg-white/10 hover:text-white"
        }`}
      >
        <Icon
          size={23}
          strokeWidth={1.8}
          className="shrink-0"
        />

        <span className="min-w-0 flex-1 whitespace-nowrap text-[14px] font-medium">
          {item.label}
        </span>

        {badge > 0 && (
          <span
            className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
              active
                ? "bg-white text-blue-700"
                : "bg-red-500 text-white"
            }`}
          >
            {badge}
          </span>
        )}
      </Link>
    );
  }

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[238px] flex-col overflow-hidden bg-gradient-to-b from-[#073568] via-[#06305f] to-[#032750] text-white shadow-xl transition-transform duration-300 lg:sticky lg:top-0 lg:z-30 lg:translate-x-0 lg:shadow-none ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 px-4">
          <Link
            href="/hospital/dashboard"
            onClick={onClose}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 shadow-md">
              <Activity size={31} strokeWidth={2.4} />
            </div>

            <div>
              <h1 className="whitespace-nowrap text-[21px] font-extrabold tracking-tight">
                Swasth<span className="text-teal-300">Link</span>
              </h1>

              <p className="mt-0.5 whitespace-nowrap text-[10px] text-blue-100">
                Your Health, Everywhere
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-blue-100 hover:bg-white/10 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Main navigation */}
        <nav className="custom-sidebar-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navigationItems.map(renderNavigationItem)}

          {/* Bottom navigation */}
          <div className="mt-8 space-y-1 border-t border-white/10 pt-5">
            {bottomItems.map(renderNavigationItem)}

            <button
              type="button"
              onClick={logout}
              className="group flex min-h-[49px] w-full items-center gap-3 rounded-xl px-3.5 py-3 text-blue-50 transition-all duration-200 hover:bg-white/10 hover:text-white"
            >
              <LogOut size={23} strokeWidth={1.8} className="shrink-0" />
              <span className="min-w-0 flex-1 whitespace-nowrap text-left text-[14px] font-medium">
                Logout
              </span>
            </button>
          </div>
        </nav>

        {/* Bottom branding */}
        <div className="relative shrink-0 overflow-hidden border-t border-white/10 px-5 py-6">
          {/* Decorative circles */}
          <div className="absolute -bottom-14 -left-8 h-32 w-32 rounded-full bg-blue-500/20" />

          <div className="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-teal-400/10" />

          <div className="relative">
            <div className="mb-3 flex items-center gap-1 text-blue-300/40">
              <HeartPulse size={31} />
              <Activity size={24} />
            </div>

            <p className="text-[18px] font-medium leading-6 text-white">
              Care
              <br />
              Connects
              <br />
              Communities
            </p>

            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-teal-400 to-blue-400" />
          </div>
        </div>
      </aside>
    </>
  );
}