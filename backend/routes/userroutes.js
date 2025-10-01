import express from "express"
import  {askfromassistant, getCurrentUser, updateAssistant}  from "../controllers/usercontroller.js";
import authmiddleware from "../middlewares/auth.js"
import upload from "../middlewares/multer.js"
const userrouter=express.Router();

userrouter.get('/current',authmiddleware,getCurrentUser)
userrouter.post('/update',authmiddleware,upload.single("AssistantImage"),updateAssistant)
userrouter.post("/askfromassistant",authmiddleware,askfromassistant)

export default userrouter;