import React from "react";
import { useStateContext } from "./ContextProvider";
import { Navigate } from "react-router-dom";
import {NavLink} from "react-router-dom";
import Dashboard from "./Dashboard";
import { Outlet } from "react-router-dom";

export default function DashboardLay() {
  return (
    <div className="flex">
      {/* Sidebar */}
     <div className="hidden md:block"> <Dashboard /></div>

      {/* Right Side Content */}
      <div className=" sm:ml-64 p-6 w-full">
        <Outlet />
      </div>
    </div>
  );
}
