import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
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

const Router = () => {

  return (
    <BrowserRouter>
      <div></div>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/user" element={<User />} />
        <Route path="/driver" element={<Driver />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/commission" element={<Commission />} />
        <Route path="/category" element={<Category />} />
        <Route path="/livechat" element={<Livechat />} />
        <Route path="/metadata" element={<Metadata />} />
        <Route path="/support" element={<Support />} />
        <Route path="/benquiry" element={<B2Benquiry />} />
        <Route path="/broadcasting" element={<Broadcasting />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default Router;
