require('dotenv').config();
const jwt = require('jsonwebtoken');
const jwt_secret = process.env.JWT_SECRET;


const generateToken = (id) => {
     return jwt.sign({id} , jwt_secret , {expiresIn:"7d"});
}

const sendToken = (user, statusCode, res) => {
  const token = generateToken(user.id);
  res.cookie("token", token, {
    httpOnly: true,
    secure:false, 
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000, 
  });
  res.status(statusCode).json({
    status: "success",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
};

module.exports = {sendToken}