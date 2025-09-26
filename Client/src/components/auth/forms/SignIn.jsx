import React, { useState } from "react";
import googleIcon from "../../../assets/icons/google.svg";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    fullname: "",
    email: "",
    password: "",
  });

  const togglePassword = () => setShowPassword(!showPassword);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:2100/api/v1/auth/register" , formData);

      if (res.data.success) {
        alert(res.data.message);
        navigate("/verified", { state: { email: formData.email } });
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      alert("Signup failed" , err);
    }
  };

  return (
    <div className="w-full flex flex-col items-center pb-10">
      {/* Google button UI */}
      <div className="flex items-center justify-center gap-3 border border-gray-300 rounded-lg lg:w-[80%] w-full lg:h-14 h-12 px-3 mt-10 capitalize cursor-pointer">
        <img src={googleIcon} alt="" className="lg:w-10 lg:h-10 h-5 w-5" />
        <span className="text-sm lg:text-lg">continue with google</span>
      </div>

      <div className="flex items-center gap-3 mt-5">
        <hr className="border-0 outline-0 w-20 h-[1px] bg-gray-200" />
        <span className="text-subtext text-sm">or sign up with</span>
        <hr className="border-0 outline-0 w-20 h-[1px] bg-gray-200" />
      </div>

      <form onSubmit={handleSignup} className="w-full flex flex-col items-center mt-10 gap-5">
        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
          className="lg:w-[80%] w-full h-12 lg:text-lg text-sm border border-gray-300 rounded-lg pl-3 focus:outline-none text-subtext"
        />
        <input
          type="text"
          name="fullname"
          placeholder="Fullname"
          onChange={handleChange}
          className="lg:w-[80%] w-full h-12 lg:text-lg text-sm border border-gray-300 rounded-lg pl-3 focus:outline-none text-subtext"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="lg:w-[80%] w-full h-12 border lg:text-lg text-sm border-gray-300 rounded-lg pl-3 focus:outline-none text-subtext"
        />
        <div className="lg:w-[80%] w-full h-12 border flex items-center justify-between border-gray-300 rounded-lg px-3">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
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
          Create account
        </button>
      </form>
    </div>
  );
};

export default Signup;
