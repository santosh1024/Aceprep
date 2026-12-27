import React, { useEffect, useRef, useState } from "react";
import { LuChevronDown, LuPin, LuPinOff } from "react-icons/lu";

function QuestionCard({
  question,
  queNumber,
  answer,
  isPinned,
  onTogglePin,
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [height, setHeight] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    if (isExpanded) {
      const contentHeight = contentRef.current.scrollHeight;
      setHeight(contentHeight + 10);
    } else {
      setHeight(0);
    }
  }, [isExpanded]);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const previewText = answer?.trim()?.replace(/\n+/g, " ")?.slice(0, 180) || "No coach note available yet.";

  return (
    <div className="soft-card rounded-[24px] mb-4 overflow-hidden py-4 px-5 group">
      <div className="flex items-start justify-between cursor-pointer" onClick={toggleExpand}>
        <div className="flex items-start gap-3.5">
          <span className="text-xs md:text-[15px] font-semibold text-violet-700 leading-[18px]">
            Q{queNumber + 1}
          </span>
          <h3 className="text-xs md:text-[14px] font-medium text-slate-900 mr-0 md:mr-20">
            {question}
          </h3>
        </div>

        <div className="flex items-center justify-end ml-4 relative">
          <div className={`flex ${isExpanded ? "md:flex" : "md:hidden group-hover:flex"}`}>
            <button
              className="flex items-center gap-2 text-xs text-slate-950 font-medium bg-violet-100 px-3 py-1 mr-2 rounded-full text-nowrap border border-violet-200 hover:border-violet-300 cursor-pointer"
              onClick={onTogglePin}
            >
              {isPinned ? <LuPinOff className="text-xs" /> : <LuPin className="text-xs" />}
            </button>
          </div>

          <button className="text-slate-400 hover:text-slate-700 cursor-pointer" onClick={toggleExpand}>
            <LuChevronDown
              size={20}
              className={`transform transition-transform duration-300 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <div className="overflow-hidden transition-all duration-300 ease-in-out" style={{ maxHeight: `${height}px` }}>
        <div ref={contentRef} className="mt-4 rounded-[20px] border border-violet-100 bg-white/80 px-5 py-4">
          <p className="text-sm text-slate-600 leading-6">{previewText}</p>
        </div>
      </div>
    </div>
  );
}

export default QuestionCard;
