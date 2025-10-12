import React, { useState, useMemo } from "react";
import { Link, NavLink } from "react-router-dom";
import { BsThreeDotsVertical } from "react-icons/bs";
import { HiOutlineChevronDown, HiOutlineChevronRight } from "react-icons/hi";
import { adminRoutes, userRoutes } from "../../routes/RoleBasedRoute";
import { useUser } from "../../providers/UserProvider";

const ResponsiveSidebar = ({ sidebarOpen, setSidebarOpen, collapsed }) => {
  const { user } = useUser();
  const role = user?.role?.toLowerCase() || "user"; // ✅ safely extract role

  console.log("Current role:", role);

  const [openSections, setOpenSections] = useState({
    OVERVIEW: true,
    DOCUMENTS: true,
    RESOURCES: true,
  });

  const toggleSection = (title) => {
    setOpenSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  // ✅ Dynamically choose routes based on role
  const sections = useMemo(() => {
    if (role === "admin") return adminRoutes;
    if (role === "rider") return userRoutes; // your rider role
    return userRoutes; // fallback
  }, [role]);

  return (
    <div className="bg-[#0F172A] h-full">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static top-0 left-0 z-50 h-screen bg-secondary/52 text-white border-r border-[#121F36]
          transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0 ${collapsed ? "w-[80px]" : "w-[280px]"} 
          transition-all duration-300 flex flex-col justify-between`}
      >
        <div className="flex flex-col flex-1">
          {/* Logo */}
          <div className="p-6 flex justify-center">
            <Link to="/" className="flex items-center gap-1">
              <span className="text-3xl text-yellow-500 font-semibold">
                Ride
              </span>
              {!collapsed && (
                <span className="text-3xl text-white font-semibold">Relife</span>
              )}
            </Link>
          </div>

          {/* Sections */}
          <div className="flex-1 px-2 overflow-y-auto font-inter">
            {sections.map((section, idx) => (
              <div key={idx} className="mb-8 font-jakarta">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.title)}
                  className="w-full flex items-center justify-between text-xs font-semibold text-gray-400 cursor-pointer mb-2 px-2"
                >
                  {!collapsed && <span>{section.title}</span>}
                  {collapsed ? null : openSections[section.title] ? (
                    <HiOutlineChevronDown size={14} />
                  ) : (
                    <HiOutlineChevronRight size={14} />
                  )}
                </button>

                {/* Section Items */}
                {openSections[section.title] && (
                  <ul className="space-y-4 pl-2">
                    {section.items.map((item, i) => (
                      <li key={i}>
                        <NavLink
                          to={item.to}
                          onClick={() => setSidebarOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-[10px] rounded-md text-sm transition-colors ${
                              isActive
                                ? "bg-tertiary text-white"
                                : "text-gray-300 hover:bg-blue-900/50"
                            }`
                          }
                        >
                          <item.icon size={18} />
                          {!collapsed && <span>{item.label}</span>}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ✅ Fixed Profile Section at Bottom */}
        <div className="bg-[#101c44] px-4 py-3 flex items-center justify-between border-t border-[#121F36] mt-auto">
          <div className="flex items-center gap-3">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="profile"
              className="w-10 h-10 rounded-full"
            />
            {!collapsed && (
              <div>
                <p className="text-sm font-medium text-white">
                  {user?.name || "User"}
                </p>
                <p className="text-xs text-gray-400">
                  {user?.email || "No email"}
                </p>
              </div>
            )}
          </div>
          {!collapsed && (
            <button className="text-gray-400 hover:text-white">
              <BsThreeDotsVertical size={18} />
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};

export default ResponsiveSidebar;
