require("dotenv").config();
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const pendingUser = require("../model/pendingUser.js");
const pwd = require("password-validator");
const bcrypt = require("bcryptjs");
const User = require("../model/user.js");
const validator = require("email-validator");
const { sendToken } = require("../utils/generatetoken.js");
const verificationcode = require("../helpers/generateOtp.js"); // helper for OTP
const sendEmail = require("../utils/sendEmail.js");

const passSchema = new pwd();
passSchema
  .is()
  .min(8)
  .is()
  .max(30)
  .has()
  .uppercase()
  .has()
  .lowercase()
  .has()
  .digits()
  .has()
  .not()
  .spaces();

const Signup = async (req, res) => {
  try {
    const { username, fullname, password, email, profileImg } = req.body;

    if (!email || !password || !username || !fullname) {
      return res.json({ success: false, message: "All fields are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const otp = verificationcode;
    await pendingUser.create({
      email,
      username,
      fullname,
      password: hashedPassword,
      profileImg,
      otp,
      createdAt: Date.now(),
    });

    await sendEmail(email, "Verify your account", `Your OTP code is: ${otp}`);

    res.json({
      success: true,
      message:
        "OTP sent to your email. Please verify to complete registration.",
    });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Server error" });
  }
};

const verifyEmail = async (req, res) => {
  try {
    const { otp } = req.body;

    if (!otp) {
      return res.json({ success: false, message: "OTP is required" });
    }

    const pending = await pendingUser.findOne({ otp });
    if (!pending) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    const newUser = await User.create({
      email: pending.email,
      username: pending.username,
      fullname: pending.fullname,
      password: pending.password,
      profileImg: pending.profileImg,
      isVerified: true,
      bio: "Hey there! I am using Ora",
      role: "user",
      posts: [],
      followers: [],
      following: [],
      savedPosts: [],
    });

    await pendingUser.deleteOne({ otp });

    res.json({
      success: true,
      message: "Account created successfully",
      user: newUser,
    });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({ success: false, message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    if (!user.isVerified) {
      return res.json({
        success: false,
        message: "Please verify your email before login",
      });
    }

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) {
      return res.json({ success: false, message: "Password not matched" });
    }

    sendToken(user, 200, res, "Login successfully");
  } catch (err) {
    console.error(err);
    return res.json({ success: false, message: "Server error" });
  }
};

const Logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  res.json({ ok: true, message: "Logged out successfully" });
};

const isAuthenticated = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.json({ status: "fail", message: "User not found" });
    }

    res.json({
      status: "success",
      message: "Profile data",
      user,
    });
  } catch (err) {
    console.error(err);
    res.json({ status: "fail", message: "Server error" });
  }
};

module.exports = { Signup, verifyEmail, login, Logout, isAuthenticated };
