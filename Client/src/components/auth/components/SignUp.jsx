import React from "react";
import logo from "../../../assets/logo/Ora s.png";
import { Link } from "react-router-dom";
import Signup from "../forms/SignIn";

const SignUp = () => {
  return (
    <div className="lg:w-[60%] w-full h-full  lg:h-[95vh] flex items-center flex-col bg-white rounded-3xl font-DM">
      <div className="w-full h-20 flex justify-between items-center lg:pl-5 lg:pr-10">
        <div className="lg:h-15 lg:w-15 h-9 w-9">
          <img src={logo} alt="" className="h-full w-full rounded-full" />
        </div>
        <div className="">
          <span className="lg:text-[1rem] text-sm  font-normal ">
            Already have account ? {""}{" "}
            <Link
              to="/auth/login"
              className="font-bold underline-offset-1 underline"
            >
              Sign in
            </Link>{" "}
          </span>
        </div>
      </div>
      <div className="mt-10">
        <h4 className="lg:text-3xl text-lg w-[80%] lg:w-full mx-auto  text-center font-bold text-heading font-oswald">
          Join our community and start your jounrney with us. Let's get you set
          up!
        </h4>
        <p className="lg:text-[1rem] text-xs font-normal text-subtext text-center mt-2">
          Enter your details to get sign in and access your details
        </p>
      </div>
      <div className="lg:w-[60%] w-full ">
        <Signup />
      </div>
    </div>
  );
};

export default SignUp;
