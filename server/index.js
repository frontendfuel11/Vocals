require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const port = process.env.PORT;
const app = express();
const Database = require("./config/DbConnect.js");
const authRouter = require("./routes/auth.routes.js");

// ✅ Allow cookies & frontend origin
app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true,              
}));

app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/v1/auth", authRouter);

app.listen(port, () => {
  console.log(`app is listening on ${port}`);
});
