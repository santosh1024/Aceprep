import React, { useContext } from "react";
import { UserContext } from "../../context/userContext";
import Navbar from "./Navbar";

function DashboardLayout({ children }) {
  const { user } = useContext(UserContext);

  return (
    <div className="w-full min-h-screen text-slate-900 bg-transparent">
      <Navbar />

      {!user ? (
        <div className="flex flex-col items-center justify-center h-[80vh] text-center px-4">
          <div className="soft-card rounded-[28px] p-8 max-w-xl">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-slate-900">Login Required</h2>
            <p className="text-base md:text-lg mb-6 text-slate-600">
              You must be logged in to access the dashboard. Please log in to continue.
            </p>
            <button className="soft-button text-white px-6 py-2.5 rounded-full font-semibold">
              Login
            </button>
          </div>
        </div>
      ) : (
        <div>{children}</div>
      )}
    </div>
  );
}

export default DashboardLayout;
