import {
  FaUserCheck,
  FaSackDollar,
  FaRegChartBar,
  FaRegShareFromSquare,
} from "react-icons/fa6";
import {
  MdOutlineDashboardCustomize,
  MdOutlineLeaderboard,
  MdOutlineCloudDownload,
} from "react-icons/md";
import { SlCalender } from "react-icons/sl";
import { AiOutlineSafety } from "react-icons/ai";
import { IoTrophyOutline } from "react-icons/io5";
import { PiCertificateBold } from "react-icons/pi";

// ⚡️ Add your real page components instead of <div> placeholders

export const userRoutes = [
  {
    title: "OVERVIEW",
    items: [
      {
        label: "Ride Request",
        icon: FaUserCheck,
        to: "/dashboard/ride-request",
        element:<div>Withdraw</div>,
      },
      {
        label: "Live Ride Tracking",
        icon: FaSackDollar,
        to: "/dashboard/my-orders",
        element: <div>Withdraw</div>,
      },
      {
        label: "Ride History",
        icon: FaSackDollar,
        to: "/dashboard/my-orders",
        element: <div>Withdraw</div>,
      },
      {
        label: "Ride Details",
        icon: FaSackDollar,
        to: "/dashboard/my-orders",
        element: <div>Withdraw</div>,
      },
      {
        label: "Profile Management",
        icon: FaSackDollar,
        to: "/dashboard/update-profile",
      
      },
    ],
  },
];

export const adminRoutes = [
  {
    title: "OVERVIEW",
    items: [
      {
        label: "Accounts",
        icon: FaUserCheck,
        to: "trader-accounts",
      },
      {
        label: "My Orders",
        icon: FaSackDollar,
        to: "/dashboard/my-orders",
        element: <div>Withdraw</div>,
      },
      {
        label: "Withdraw Profit",
        icon: FaSackDollar,
        to: "/dashboard/profit-share",
        element: <div>Withdraw</div>,
      },
    ],
  },
  {
    title: "DOCUMENTS",
    items: [
      {
        label: "Contract",
        icon: FaRegChartBar,
        to: "/dashboard/contracts",
        element: <div>Contracts</div>,
      },
      {
        label: "Verification",
        icon: AiOutlineSafety,
        to: "/dashboard/verification",
        element: <div>Verification</div>,
      },
      {
        label: "Downloads",
        icon: MdOutlineCloudDownload,
        to: "/dashboard/downloads",
        element: <div>Downloads</div>,
      },
      {
        label: "Certificates",
        icon: PiCertificateBold,
        to: "/dashboard/certificates",
        element: <div>Certificates</div>,
      },
    ],
  },
  {
    title: "RESOURCES",
    items: [
      {
        label: "Economic Calendar",
        icon: SlCalender,
        to: "/dashboard/economic-calendar",
        element: <div>Calendar</div>,
      },
      {
        label: "News Feeds",
        icon: MdOutlineDashboardCustomize,
        to: "/dashboard/news-feeds",
        element: <div>News</div>,
      },
      {
        label: "Leaderboard",
        icon: MdOutlineLeaderboard,
        to: "/dashboard/leaderboard",
        element: <div>Leaderboard</div>,
      },
      {
        label: "Competition",
        icon: IoTrophyOutline,
        to: "/dashboard/competition",
        element: <div>Competition</div>,
      },
      {
        label: "Refer A Friend",
        icon: FaRegShareFromSquare,
        to: "/dashboard/refer",
        element: <div>Refer</div>,
      },
    ],
  },
];

export const RoleBasedRoute = (role) => {
  return role === "admin" ? adminRoutes : userRoutes;
};
