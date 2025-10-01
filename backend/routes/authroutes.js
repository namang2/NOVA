import express from "express"
import {signup ,login, logout} from "../controllers/authcontroller.js"
const authrouter=express.Router();

authrouter.post('/signup',signup)
authrouter.post('/login',login)
authrouter.get('/logout',logout)

export default authrouter;