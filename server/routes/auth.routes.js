const express = require("express");
const authRouter = express.Router();
const {
  Signup,
  login,
  verifyEmail,
  Logout,
  isAuthenticated,
} = require("../controller/Auth.controller.js");
const { protect } = require("../middleware/auth.middleware.js");

authRouter
  .post("/register", Signup)
  .post("/verify-email", verifyEmail)
  .post("/login", login)
  .post("/logout", Logout)
  .get("/home", protect, isAuthenticated);

module.exports = authRouter;
