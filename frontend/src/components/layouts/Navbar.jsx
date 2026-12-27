import React from "react";
import ProfileInfoCard from "../../components/Cards/ProfileInfoCard";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="sticky top-0 z-30 px-4 py-3 backdrop-blur-xl bg-white/75 border-b border-violet-100">
      <div className="container mx-auto flex items-center justify-between gap-5 px-5 h-full">
        <Link to="/" className="block">
          <h2 className="text-xl md:text-2xl font-bold tracking-[0.24em] text-slate-900 uppercase">
            AcePrep
          </h2>
        </Link>
        <div className="flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
          Interview Workspace
        </div>
        <ProfileInfoCard />
      </div>
    </div>
  );
}

export default Navbar;