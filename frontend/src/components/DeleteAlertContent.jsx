import React from "react";

const DeleteAlertContent = ({ content, onDelete }) => {
  return (
    <div className="p-6 bg-slate-950/40">
      <p className="text-[16px] text-slate-100">{content}</p>

      <div className="flex justify-end mt-6">
        <button
          type="button"
          className="bg-rose-500 py-2 px-3 rounded-lg text-white cursor-pointer hover:bg-rose-400"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default DeleteAlertContent;
