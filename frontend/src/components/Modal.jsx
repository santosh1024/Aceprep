import React from "react";

function Modal({ isOpen, onClose, children, title, hideHeader }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center w-full h-full bg-slate-950/70 backdrop-blur-sm px-3">
      <div className="relative flex flex-col bg-white/95 shadow-[0_25px_70px_rgba(79,70,229,0.18)] rounded-[24px] overflow-hidden border border-violet-100 max-h-[92vh] w-full max-w-[560px]">
        {!hideHeader && (
          <div className="flex items-center justify-between border-b border-violet-100 p-3">
            <h3 className="md:text-lg font-medium text-slate-900">{title}</h3>
          </div>
        )}

        <button
          type="button"
          className="hover:bg-slate-100 hover:text-slate-900 rounded-lg text-sm w-8 h-8 text-slate-500 bg-transparent flex justify-center items-center absolute top-3.5 right-3.5 cursor-pointer"
          onClick={onClose}
        >
          <svg
            className="w-4 h-4"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1l12 12M13 1L1 13"
            />
          </svg>
        </button>

        <div className="flex-1 overflow-y-auto custom-scrollbar">{children}</div>
      </div>
    </div>
  );
}

export default Modal;

