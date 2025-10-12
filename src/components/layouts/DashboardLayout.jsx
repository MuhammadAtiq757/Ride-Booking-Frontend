import { Outlet } from "react-router-dom";
import { useState } from "react";
import { RoleBasedRoute } from "../../routes/RoleBasedRoute";
import DashboardNavbar from "./DashboardNavbar";
import ResponsiveSidebar from "./ResponsiveSidebar";

const DashboardLayout = ({ role = "admin" }) => {
  const Menus = RoleBasedRoute(role);

  // state for sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false); // for mobile
  const [collapsed, setCollapsed] = useState(false); // for desktop collapse

  return (
    <div className="flex min-h-screen bg-[#192b55]">
      {/* Sidebar */}
      <div className="h-screen overflow-hidden">
        <ResponsiveSidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <DashboardNavbar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* 👉 Nested dashboard routes will render here */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
