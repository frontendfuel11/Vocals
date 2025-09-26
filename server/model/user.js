const { Schema, model } = require("mongoose");

const authSchema = new Schema(
  {
    username: {
      type: String,
      unique: true,
      minlength: 5, // ✅ fixed typo
      required: true,
    },
    fullname: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    bio: {
      type: String,
      default: "Hey there! I am using Ora",
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    profileImg: {
      type: String,
      default:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXIdvC1Q4WL7_zA6cJm3yileyBT2OsWhBb9Q&s",
    },
    date: {
      type: Date,
      default: Date.now,
    },
    posts: [
      {
        type: Schema.Types.ObjectId,
        ref: "Post",
      },
    ],
    followers: [
      {
        type: Schema.Types.ObjectId,
        ref: "users", 
      },
    ],
    following: [
      {
        type: Schema.Types.ObjectId,
        ref: "users", 
      },
    ],
    savedPosts: [
      {
        type: Schema.Types.ObjectId,
        ref: "Post",
      },
    ],
    isVerified:{
      type:Boolean,
      default:false
    },
    verificationCode:{
      type:String
    }
  },
  { timestamps: true }
);

const User = model("users", authSchema); 
module.exports = User;
