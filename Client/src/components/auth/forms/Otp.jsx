import React, { useRef } from "react";
import axios from "axios";

const Otp = ({ email }) => {
  const inputsRef = useRef([]);

  const handleChange = (e, index) => {
    let value = e.target.value.toUpperCase(); 
    if (/[^A-Z0-9]/.test(value)) {
      value = "";
    }
    e.target.value = value;

    if (value && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otp = inputsRef.current.map((input) => input.value).join(""); 

    if (otp.length < 6) {
      alert("Please enter the complete OTP");
      return;
    }

    try {
      const res = await axios.post("http://localhost:2100/api/v1/auth/verify-email", {
        otp,
      });
      alert(res.data.message);
    } catch (err) {
      console.log(err);
      alert("Invalid OTP");
    }
  };

  return (
    <div>
      <div className="flex flex-col items-center gap-3 mb-10">
        <h1 className="text-5xl font-oswald font-bold text-heading">
          OTP Verification
        </h1>
        <span className="text-subtext">
          We have sent you a <b>One Time Verification</b> code on your Gmail
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full flex flex-col items-center gap-6"
      >
        <div className="flex justify-center gap-3 font-DM">
          {Array.from({ length: 6 }).map((_, i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              ref={(el) => (inputsRef.current[i] = el)}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className="h-14 w-14 text-center text-2xl font-bold rounded-lg border-2 border-blue outline-none uppercase"
            />
          ))}
        </div>
        <button
          type="submit"
          className="w-40 h-12 bg-golden text-white rounded-lg mt-5 hover:opacity-90 transition"
        >
          Verify OTP
        </button>
      </form>
    </div>
  );
};

export default Otp;
