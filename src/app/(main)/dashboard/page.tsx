import Devices from "@/src/components/dashboard/Devices";
import HeroSection from "@/src/components/dashboard/HeroSection";
import RecentProjects from "@/src/components/dashboard/RecentProjects";

const Dashboard = () => {
  return (
    <div className="space-y-5">
      <HeroSection />
      <Devices />
      <RecentProjects />
    </div>
  );
};

export default Dashboard;
