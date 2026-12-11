import HospitalLayout from "@/app/components/hospital/layout/HospitalLayout";

import WelcomeSection from "@/app/components/hospital/dashboard/WelcomeSection";
import HospitalStats from "@/app/components/hospital/dashboard/HospitalStats";
import QuickActions from "@/app/components/hospital/dashboard/QuickActions";
import RecentPatientActivity from "@/app/components/hospital/dashboard/RecentPatientActivity";
import HospitalOverview from "@/app/components/hospital/dashboard/HospitalOverview";
import QuickLinks from "@/app/components/hospital/dashboard/QuickLinks";
import DashboardFooter from "@/app/components/hospital/dashboard/DashboardFooter";

export default function HospitalDashboardPage() {
  return (
    <HospitalLayout>
      <div className="space-y-6">

        {/* Welcome Section */}
        <WelcomeSection />

        {/* Hospital Statistics */}
        <HospitalStats />

        {/* Dashboard Main Content */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">

          {/* Left Section */}
          <div className="min-w-0 space-y-6">
            <QuickActions />

            <RecentPatientActivity />
          </div>

          {/* Right Section */}
          <aside className="space-y-6">
            <HospitalOverview />

            <QuickLinks />
          </aside>

        </div>

        {/* Dashboard Footer */}
        <DashboardFooter />

      </div>
    </HospitalLayout>
  );
}