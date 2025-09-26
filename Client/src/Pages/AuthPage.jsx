import React from "react";
import Sidecontent from "../components/auth/components/Sidecontent";
import { Outlet } from "react-router-dom";

const AuthPage = () => {
  return (
    <div className="lg:bg-[#000000] bg-white h-screen w-screen lg:px-10 lg:py-[2.5vh] px-5 py-5 flex justify-center items-center gap-2">
      <Sidecontent />
      <Outlet />
    </div>
  );
};

export default AuthPage;
