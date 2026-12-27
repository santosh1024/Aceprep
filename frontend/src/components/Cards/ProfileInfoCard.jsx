import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userContext";

const ProfileInfoCard = () => {
  const { user, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/");
  };

  return (
    user && (
      <div className="flex items-center gap-3 glass-panel px-3 py-2 rounded-full">
        <img
          src={user.profileImageUrl}
          alt=""
          className="w-10 h-10 rounded-full bg-slate-950 border border-white/10"
        />
        <div>
          <div className="text-[15px] text-white font-bold leading-3">{user.name || ""}</div>
          <button
            className="text-rose-300 text-sm font-semibold cursor-pointer hover:underline"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    )
  );
};

export default ProfileInfoCard;
