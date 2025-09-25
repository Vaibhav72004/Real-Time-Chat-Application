// Isme hum apne backend server ka main entry point banayenge.
// Ek basic se server bnaya jo port 3000 pe chalega.

// Pehle Node.js me CommonJS module system hota tha (require aur module.exports).
// ES6 ke baad hum apne backend me bhi ES Modules (ESM) use kar sakte hain (import aur export).

import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import userRoute from "./routes/user.route.js";
import messageRoute from "./routes/message.route.js";
import { app, server } from './SocketIO/server.js';

// import path from "path";
import { fileURLToPath } from "url";

// dirname nikalne ke liye (kyunki ES modules me __dirname by default nahi hota)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

// middleware
app.use(express.json());
app.use(cookieParser());
// app.use(cors());
app.use(cors({
  origin: "http://localhost:5173", // React ka default dev server  // Taki local host me cookies save ho ske
  credentials: true
}));


const PORT = process.env.PORT || 4001
const URI = process.env.MONGODB_URI

// Database se connection establish kiya
try {
  mongoose.connect(URI)
  console.log("Connected to MongoDB")
} catch (error) {
  console.log(error)
}

// routes
app.use("/api/user", userRoute);
app.use("/api/message", messageRoute);

// Code for Deployement


if (process.env.NODE_ENV === "production") {
  const dirPath = path.join(__dirname, "../frontend/dist");

  app.use(express.static(dirPath));

  app.get("*", (req, res) => {
    res.sendFile(path.resolve(dirPath, "index.html"));
  });
}

// if(process.env.NODE_ENV === "production"){
//   const dirPath = path.resolve();

//   app.use(express.static("./frontend/dist"));
//   app.get("*", (req, res) => {
//     res.sendFile(path.resolve(dirPath, "./frontend/dist", "index.html"));
//   });
// }


server.listen(PORT, () => {
  console.log(`Server is Running on port ${PORT}`)
})
