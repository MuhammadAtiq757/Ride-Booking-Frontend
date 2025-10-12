import { Route, Routes } from "react-router";
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Contact from "../pages/public/Contact";
import MainLayout from "../components/layouts/MainLayout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import DashboardLayout from "../components/layouts/DashboardLayout";
import RideRequestForm from "../pages/dashboard/rider/RideRequestForm";
import ProfileManagement from "../pages/dashboard/rider/ProfileManagement";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route path="ride-request" element={<RideRequestForm />} />
        <Route path="update-profile" element={<ProfileManagement/>} />
      </Route>
    </Routes>
  );
};

export default Router;
