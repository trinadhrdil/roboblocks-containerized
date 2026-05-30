import Navbar from "@/src/components/dashboard/Navbar";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (<div>
    <Navbar/>
    {children}
    </div>);
};

export default MainLayout;
