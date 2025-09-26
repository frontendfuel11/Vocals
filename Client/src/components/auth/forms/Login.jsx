import React, { useState, useEffect } from "react";
import googleIcon from "../../../assets/icons/google.svg";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { checkAuth } from "../../../redux/slice/authSlice";
import Api from "../../../Apis/APis";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword(!showPassword);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const res = await Api.post(`/auth/login`, formData);
  
      if (res.data.status === "success") {   // ✅ changed
        dispatch(checkAuth());
        navigate("/home");
        alert(res.data.message || "Login successful");
      } else {
        alert(res.data.message || "Login failed");
      }
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Google Login Button */}
      <div className="flex items-center justify-center gap-3 border border-gray-300 rounded-lg lg:w-[80%] w-full lg:h-14 h-12 px-3 mt-10 capitalize cursor-pointer">
        <img src={googleIcon} alt="" className="lg:w-10 lg:h-10 h-5 w-5" />
        <span className="text-sm lg:text-lg">continue with google</span>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 mt-5">
        <hr className="border-0 outline-0 w-20 h-[1px] bg-gray-200" />
        <span className="text-subtext text-sm">or sign in with</span>
        <hr className="border-0 outline-0 w-20 h-[1px] bg-gray-200" />
      </div>

      {/* Login Form */}
      <form
        className="w-full flex flex-col items-center mt-10 gap-5"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="lg:w-[80%] w-full h-12 border border-gray-300 rounded-lg pl-3 focus:outline-none text-subtext lg:text-lg text-sm"
        />

        <div className="flex items-center lg:w-[80%] w-full h-12 border border-gray-300 rounded-lg justify-between px-3">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-[92%] h-12 rounded-lg focus:outline-none text-subtext lg:text-lg text-sm"
          />
          <div onClick={togglePassword}>
            {showPassword ? (
              <LuEyeClosed className="text-gray-400 text-xl cursor-pointer" />
            ) : (
              <LuEye className="text-gray-400 text-xl cursor-pointer" />
            )}
          </div>
        </div>

        <button
          type="submit"
          className="lg:w-[80%] w-full h-12 bg-golden text-white rounded-lg transition duration-300"
        >
          login
        </button>

        <span className="text-sm font-bold text-gray-700 underline cursor-pointer">
          Forgot Password ?
        </span>
      </form>
    </div>
  );
};

export default Login;
