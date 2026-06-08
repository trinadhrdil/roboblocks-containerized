import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/src/components/dashboard/AppSidebar";
import Navbar from "@/src/components/dashboard/Navbar";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <SidebarProvider>
        <AppSidebar />
        <main className="w-full">
          <Navbar />
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
};

export default MainLayout;
