import React from "react";
import { LuX } from "react-icons/lu";

const Drawer = ({ isOpen, onClose, title, children }) => {
  return (
    <div
      className={`fixed top-[64px] right-0 z-40 h-[calc(100dvh-64px)] p-4 overflow-y-auto transition-transform bg-slate-950/95 shadow-[0_20px_60px_rgba(3,7,18,0.75)] w-full md:w-[40vw] border-l border-white/10 text-slate-100 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
      tabIndex="-1"
      aria-labelledby="drawer-right-label"
    >
      <div className="flex items-center justify-between text-center mb-4">
        <h5 id="drawer-right-label" className="flex items-center text-base font-semibold text-white">
          {title}
        </h5>

        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 bg-transparent hover:bg-white/10 hover:text-white rounded-lg text-sm p-1.5 ml-auto inline-flex items-center w-8 h-8 justify-center cursor-pointer"
        >
          <LuX className="text-lg" />
        </button>
      </div>

      <div className="text-sm mx-3 mb-6">{children}</div>
    </div>
  );
};

export default Drawer;
