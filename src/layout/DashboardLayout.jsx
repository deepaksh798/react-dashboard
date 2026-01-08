import { Outlet } from "react-router-dom";
import SideNav from "../components/SideNav";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen bg-[#eef1f4]">
      {/* Sidebar */}
      <SideNav />

      {/* Main content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
