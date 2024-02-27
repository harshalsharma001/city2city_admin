import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Dashboard from "../Admin/Dashboard/Dashboard";
import User from "../Admin/User/User";
import Jobs from "../Admin/Jobs/Jobs";
import Category from "../Admin/Category/Category";
import Livechat from "../Admin/Livechat/Livechat";
import Support from "../Admin/Support/Support";
import Broadcasting from "../Admin/Broadcasting/Broadcasting";
import B2Benquiry from "../Admin/B2Benquiry/B2Benquiry";
import Metadata from "../Admin/Metadata/Metadata";
import Driver from "../Admin/Driver/Driver";
import Commission from "../Admin/Commission/Commission";
import Login from "../authComponent/LoginPage/LoginPage";
import Footer from "../Admin/Footer/Footer";
import UserDetails from "../Admin/User/UserDetails";
import DriverDetails from "../Admin/Driver/DriverDetails";
import JobDetails from "../Admin/Jobs/JobDetails";
import ForgotPassword from "../authComponent/ForgotPassword/ForgotPassword";
import ResetPassword from "../authComponent/ResetPassword/ResetPassword";

const Router = () => {
  const ScrollToTop = () => {
  const { pathname } = useLocation();

    useEffect(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, [pathname]);

    return null;
  };

  return (
    <BrowserRouter>
     <ScrollToTop />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/user" element={<User />} />
        <Route path="/driver" element={<Driver />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/job-details" element={<JobDetails />} />
        <Route path="/commission" element={<Commission />} />
        <Route path="/category" element={<Category />} />
        <Route path="/livechat" element={<Livechat />} />
        <Route path="/metadata" element={<Metadata />} />
        <Route path="/support" element={<Support />} />
        <Route path="/benquiry" element={<B2Benquiry />} />
        <Route path="/broadcasting" element={<Broadcasting />} />
        <Route path="/user/user-details" element={<UserDetails />}/>
        <Route path="/driver/driver-details" element={<DriverDetails />}/>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default Router;
