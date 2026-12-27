import React from "react";
import { LuTrash2 } from "react-icons/lu";
import { getInitials } from "../../utils/helper";

function SummaryCard({
  colors,
  role,
  topicsToFocus,
  experience,
  questions,
  description,
  lastUpdated,
  onSelect,
  onDelete,
}) {
  return (
    <div
      className="rounded-2xl p-2 overflow-hidden cursor-pointer hover:shadow-[0_25px_55px_rgba(5,10,20,0.5)] relative group border border-white/10 bg-slate-900/60"
      onClick={onSelect}
    >
      <div
        className="rounded-xl p-4 cursor-pointer relative"
        style={{
          background: colors.bgcolor,
        }}
      >
        <div className="flex items-start">
          <div className="flex-shrink-0 w-12 h-12 bg-white/90 rounded-md flex items-center justify-center mr-4">
            <span className="text-lg font-semibold text-slate-900">{getInitials(role)}</span>
          </div>

          <div className="flex-grow">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-[17px] font-medium text-slate-950">{role}</h2>
                <p className="text-sm font-medium text-slate-800">{topicsToFocus}</p>
              </div>
            </div>
          </div>
        </div>
        <button
          className="hidden group-hover:flex items-center gap-2 text-xs text-rose-700 font-medium bg-rose-100 px-3 py-2 rounded text-nowrap border border-rose-200 hover:border-rose-300 absolute top-0 right-0 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          <LuTrash2 />
        </button>
      </div>
      <div className="px-3 pb-3">
        <div className="flex items-center mt-4 gap-3 flex-wrap">
          <div className="text-[12px] font-medium text-slate-100 px-3 py-1 border border-white/10 bg-slate-800 rounded-full">
            Experience: {experience} {experience === 1 ? "year" : "years"}
          </div>
          <div className="text-[12px] font-medium text-slate-100 px-3 py-1 border border-white/10 bg-slate-800 rounded-full">
            {questions} Q&A
          </div>
          <div className="text-[12px] font-medium text-slate-100 px-3 py-1 border border-white/10 bg-slate-800 rounded-full">
            Last Updated: {lastUpdated}
          </div>
        </div>
        <p className="text-[13px] font-medium mt-3 py-1 text-slate-300 line-clamp-2">{description}</p>
      </div>
    </div>
  );
}

export default SummaryCard;
