import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";

export default function Mainlayout() {
  return (
    <>
      <div className="flex min-h-screen">
        <Navbar />
        <div className="p-8 bg-gray-100 flex-1">
          <Outlet />
          <Footer />
        </div>
      </div>
    </>
  );
}
