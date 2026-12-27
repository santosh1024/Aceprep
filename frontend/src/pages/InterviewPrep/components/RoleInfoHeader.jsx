import React from "react";

function RoleInfoHeader({ role, topicsToFocus, experience, questions, lastUpdated }) {
  return (
    <div className="relative p-4 border-b border-white/10 bg-slate-950/70">
      <div className="container mx-auto md:px-12">
        <div className="h-[120px] flex flex-col justify-center relative z-10">
          <div className="flex items-start">
            <div className="flex-grow">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-medium text-white">{role}</h2>
                  <p className="text-sm font-medium text-slate-300 mt-1">{topicsToFocus}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4 flex-wrap">
          <div className="text-[12px] font-semibold text-slate-100 bg-slate-800 px-3 py-2 rounded-full border border-white/10">
            Experience: {experience} {experience == 1 ? "Year" : "Years"}
          </div>

          <div className="text-[12px] font-semibold text-slate-100 bg-slate-800 px-3 py-2 rounded-full border border-white/10">
            {questions} Q&A
          </div>

          <div className="text-[12px] font-semibold text-slate-100 bg-slate-800 px-3 py-2 rounded-full border border-white/10">
            Last Updated: {lastUpdated}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoleInfoHeader;