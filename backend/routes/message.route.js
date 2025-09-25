// Apne messages ka route define krenge 
import express from "express";
import { sendMessage } from "../controller/message.controller.js";
import secureRoute from "../middleware/secureRoute.js";
import { getMessage } from "../controller/message.controller.js";

// Isse route create krte hai
const router = express.Router();

// Message bhejne ke liye route
// secureRoute middleware ka matlab hai ki ye route sirf authenticated users ke liye accessible hoga
router.post("/send/:id", secureRoute, sendMessage);

router.get("/get/:id", secureRoute, getMessage);



export default router;