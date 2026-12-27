import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

function Input({ value, onChange, label, placeholder, type }) {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="mt-3">
      <label className="text-[17px] text-slate-700 mt-5">{label}</label>
      <div className="flex mt-1 border border-violet-100 p-2.5 hover:border-violet-300 rounded-xl bg-slate-50">
        <input
          value={value}
          onChange={(e) => onChange(e)}
          label={label}
          className="w-full bg-transparent outline-none text-slate-900 placeholder:text-slate-400"
          placeholder={placeholder}
          type={type === "password" ? (showPassword ? "text" : "password") : type}
        />
        {type === "password" && (
          <>
            {showPassword ? (
              <FaRegEye
                className="text-violet-700 cursor-pointer"
                size={18}
                onClick={() => toggleShowPassword()}
              />
            ) : (
              <FaRegEyeSlash
                className="cursor-pointer text-slate-400"
                size={18}
                onClick={() => toggleShowPassword()}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Input;
