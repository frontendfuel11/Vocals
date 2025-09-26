require("dotenv").config();
const jwt = require("jsonwebtoken");
const User = require("../model/user.js");
const jwt_secret = process.env.JWT_SECRET;

const protect = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.json({
      status: "fail",
      code: "MISSING_TOKEN",
      error: "not authorized , token missing",
    });
  }
  try {
    const decode = jwt.verify(token, jwt_secret);
    const currentUser = await User.findById(decode.id);
    if (!currentUser) {
      return res.json({
        status: "fail",
        code: "USER_NOT_FOUND",
        error: "User belonging to this token no longer exists",
      });
    }
    req.user = currentUser;
    next();
  } catch (err) {
    res.json({
      status: "fail",
      code: "AUTH_ERROR",
      message:
        err.name === "TokenExpiredError"
          ? "Token expired, please login again"
          : "Invalid token",
    });
  }
};

module.exports = { protect };