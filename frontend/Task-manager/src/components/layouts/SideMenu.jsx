import React, { useContext, useEffect, useState } from "react";
import { SIDE_MENU_DATA, SIDE_MENU_USER_DATA } from "../../utils/data";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userContext";

const SideMenu = ({ activeMenu }) => {

  const { user, clearUser } = useContext(UserContext);
  const actualUser = user?.user || user
  
  const [sideMenuData, setSideMenuData] = useState([]);

  const navigate = useNavigate();

  const handleClick = (route) => {
    if (route === "__logout") {
      handleLogout();
      return;
    }
    navigate(route);
  };

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/login");
  };

  useEffect(() => {
    if (user) {
      setSideMenuData(
        user?.role === "admin" ? SIDE_MENU_DATA : SIDE_MENU_USER_DATA
      );
    }
    return () => {};
  }, [user]);
  return (
        <div className="w-64 h-[calc(100vh-61px)] sticky top-[60px] left-0 bg-white border-r border-gray-200/50 z-20 overflow-y-auto">
          
            <div className="flex flex-col items-center justify-center mb-7 pt-5">
                <div className="relative">
                  {actualUser.profileImageUrl? (
                    <img src={actualUser?.profileImageUrl } alt="Profile Image"
                    className="w-20 h-20 bg-slate-400 rounded-full"
                     />
                    ): (
                      <div className="w-20 h-20 bg-slate-400 rounded-full flex items-center justify-center text-white text-sm">N/A</div>
                    )}
                </div>

                {actualUser?.role === "admin" && (<div className="text-[10px] font-medium text-white bg-blue-500 px-3 py-0.5 rounded mt-1">Admin</div>)}

                <h5 className="text-gray-950 font-medium leading-6 mt-3">
                    {actualUser?.name || ""}
                </h5>

                <p className="text-[12px] text-gray-500">
                    {actualUser?.email || "" }
                </p>
            </div>

            {sideMenuData.map((item, index) => (
                <button 
                    key={`menu_${index}`}
                    className={`w-full flex items-center gap-4 text-[17px] ${activeMenu == item.label ? "text-blue-500 bg-linear-to-r from-blue-50/40 to-blue-100/50 border-r-2 " : ""
                    } py-3 px-6 mb-3 cursor-pointer`}
                    onClick={() => handleClick(item.path)}
                >
                    <item.icon className= "text-xl" />
                    {item.label }
                </button>
            ))}
        </div>
  )
};

export default SideMenu;
