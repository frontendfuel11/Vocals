import React from "react";
import logo from "../../../assets/logo/Ora s.png";
import { LuArrowLeft } from "react-icons/lu";
import Otp from "../forms/Otp";
const Accountverified = () => {
  const backbtn = () => {
    window.history.back();
  };
  return (
    <div className="lg:w-[60%] w-full h-full lg:h-[95vh] flex items-center flex-col bg-white rounded-3xl font-DM">
      <div className="w-full h-20 flex  items-center lg:pl-5 lg:pr-10 gap-5">
        <div
          className="w-13 h-13 bg-blue flex items-center justify-center rounded-lg "
          onClick={backbtn}
        >
          <LuArrowLeft className="text-golden text-2xl" />
        </div>
        <div className="lg:h-15 lg:w-15 h-9 w-9">
          <img src={logo} alt="" className="h-full w-full rounded-full" />
        </div>
      </div>
      <div className="mt-20">
          <Otp/>
      </div>
    </div>
  );
};

export default Accountverified;
