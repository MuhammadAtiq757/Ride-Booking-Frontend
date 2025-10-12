import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { FaRegBell } from "react-icons/fa";
import { BsSun, BsMoon } from "react-icons/bs";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const DashboardNavbar = ({ collapsed, setCollapsed, setSidebarOpen }) => {
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  // simple breadcrumb generator
  const pathSegments = location.pathname.split("/").filter(Boolean);

  return (
    <nav className="flex items-center justify-between p-5 bg-[#0F172A] text-white shadow-md sticky top-0 z-40 border-b border-[#121F36]">
      {/* Left side: sidebar toggle + breadcrumbs */}
      <div className="flex items-center gap-4">
        {/* Sidebar toggle for mobile */}
        <button
          onClick={() => setSidebarOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-md bg-[#1b2b55] hover:bg-[#223466]"
        >
          <HiOutlineMenuAlt2 size={20} />
        </button>
        {/* Collapse button (desktop only) */}
        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="hidden lg:block px-2 py-1 rounded-md bg-[#1b2b55] hover:bg-[#223466]"
        >
          {collapsed ? "Expand" : "Collapse"}
        </button>
        {/* Breadcrumb */}
        <div className="text-sm text-gray-300">
          <Link to="/dashboard" className="hover:text-white">
            Dashboard
          </Link>
          {pathSegments.slice(1).map((segment, idx) => (
            <span key={idx} className="ml-2">
              / <span className="capitalize">{segment.replace("-", " ")}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Right side: actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-2 rounded-md hover:bg-[#1b2b55]">
          <FaRegBell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode((prev) => !prev)}
          className="p-2 rounded-md hover:bg-[#1b2b55]"
        >
          {darkMode ? <BsSun size={18} /> : <BsMoon size={18} />}
        </button>

        {/* Profile avatar */}
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="profile"
          className="w-9 h-9 rounded-full border border-gray-600"
        />
      </div>
    </nav>
  );
};

export default DashboardNavbar;